import "../../styles/booking.less";
import "./index.less";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "../../routing/navigation";
import { useLanguage } from "../../i18n/LanguageProvider";
import { formatMoney } from "../../catalog/format";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../components/AsyncState";
import { getOrder, listOrders } from "../../orders/api";
import { orderGroup, serviceState } from "../../orders/display";
import { OrderNumber } from "../../orders/OrderNumber";
import { OrderAction } from "../../orders/OrderActions";
import { orderCountdown } from "../../orders/order-countdown";
import {
  orderStatusMessages,
  refundStatusMessages,
  serviceStatusMessages,
  statusLabel,
} from "../../orders/statusMessages";
import type { Order, OrderItem, OrderSummary } from "../../orders/types";

function stamp(value: string, language: string) {
  const date = new Date(value);
  const day = date.toLocaleDateString(language, {
    month: "short",
    day: "numeric",
  });
  const time = date.toLocaleTimeString(language, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  return [day, time].join(" · ");
}

const filters = {
  all: "orders.all",
  unpaid: "status.unpaid",
  paid: "status.paid",
  ended: "orders.ended",
} as const;

async function loadOrders() {
  const first = await listOrders(1, 100);
  const rows = [...first.data];
  const { total, limit } = first.pagination;
  for (let page = 2; page <= Math.ceil(total / limit); page++) {
    rows.push(...(await listOrders(page, limit)).data);
  }
  return [...new Map(rows.map((row) => [row.id, row])).values()].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  );
}

export function OrderListPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<keyof typeof filters>("all");
  const orders = useQuery({ queryKey: ["orders"], queryFn: loadOrders });
  const rows = orders.data?.filter(
    (row) => filter === "all" || orderGroup(row.status) === filter,
  );
  return (
    <div className="trip-page order-page orders-view">
      <header className="trip-head">
        <h1>
          {t("orders.my")} <em>{t("orders.tab")}</em>
        </h1>
        <div
          className="order-filters"
          role="group"
          aria-label={t("orders.filters")}
        >
          {(Object.keys(filters) as Array<keyof typeof filters>).map((key) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {t(filters[key])}
            </button>
          ))}
        </div>
      </header>
      {orders.isLoading && (
        <LoadingState>{t("orders.loadingOrders")}</LoadingState>
      )}
      {orders.isError && (
        <ErrorState error={orders.error} retry={() => void orders.refetch()} />
      )}
      {rows?.length === 0 && (
        <EmptyState
          action={
            filter === "all" && (
              <Link className="button button-accent" to="/companions#hosts">
                {t("companions.meetTheHosts")}
              </Link>
            )
          }
        >
          {t(filter === "all" ? "orders.noBookingsYet" : "orders.emptyFilter")}
        </EmptyState>
      )}
      <div className="trip-items order-list">
        {rows?.map((row) => (
          <OrderCard key={row.id} row={row} />
        ))}
      </div>
    </div>
  );
}

function OrderCard({ row }: { row: OrderSummary }) {
  const { t, language } = useLanguage();
  const client = useQueryClient();
  const card = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!card.current || !window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);
  const detail = useQuery({
    queryKey: ["orders", row.id],
    queryFn: () => getOrder(row.id),
    enabled: visible,
    staleTime: 0,
  });
  const order = detail.data?.order;
  useEffect(() => {
    if (visible && order && order.status !== row.status) {
      void client.invalidateQueries({ queryKey: ["orders"], exact: true });
      void detail.refetch({ cancelRefetch: false });
    }
  }, [visible, row.status, order?.status, detail.refetch, client]);
  const paid = order && (order.paidAt || order.status === "COMPLETED" ||
    orderGroup(order.status) === "paid" || order.status === "REFUNDED" ||
    ["SUCCESS", "CAPTURED", "REFUNDED"].includes(order.payment.status));
  const kinds = new Set(order?.items.map((item) => item.type));
  const labels = [];
  if (kinds.has("COMPANION")) labels.push(t("nav.host"));
  if (kinds.has("HOTEL")) labels.push(t("nav.hotel"));
  if (kinds.has("COMPANION")) labels.push(t("orders.concierge"));
  return (
    <article className="booking-card" ref={card}>
      <header>
        <div>
          <span className="status-pill" data-state={orderGroup(row.status)}>
            {t(orderStatusMessages[row.status])}
          </span>
          <span className="booking-number"><OrderNumber value={row.orderNumber} /></span>
          <small>
            {labels.join(" · ") ||
              t("orders.serviceCount", { count: row.itemCount })}
          </small>
        </div>
        <div className="booking-total">
          <strong>
            {formatMoney(row.totalAmount, row.currency, language)}
          </strong>

          <small>
            {t("orders.created")} {stamp(row.createdAt, language)}
          </small>
        </div>
      </header>
      <div className="booking-body">
        {detail.isError ? (
          <ErrorState
            error={detail.error}
            retry={() => void detail.refetch()}
          />
        ) : order && order.status === row.status ? (
          order.items.map((item) => (
            <ServiceRow order={order} item={item} key={item.id} />
          ))
        ) : (
          <div className="booking-placeholder">{t("common.loading")}</div>
        )}
        {row.status === "PENDING_PAYMENT" &&
          (!order || order.status === row.status) && <PaymentPanel row={row} />}
      </div>
      <div className="card-footer">
        <Dialog.Root>
          <Dialog.Trigger className="button button-ghost button-small">
            {t("order.orderDetails")}
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="booking-overlay" />
            <Dialog.Content className="booking-card booking-dialog" aria-describedby={undefined}>
              <Dialog.Close className="booking-close" aria-label={t("orders.close")}>
                <X size={19} strokeWidth={1.5} />
              </Dialog.Close>
              <Dialog.Title>{t("orders.serviceEmphasis")}</Dialog.Title>
              <span className="booking-number"><OrderNumber value={row.orderNumber} /></span>
              {order ? (
                <>
                  <dl>
                    <dt>{t("orders.created")}</dt>
                    <dd>{stamp(row.createdAt, language)}</dd>
                    {paid && <>
                      <dt>{t("orders.paidAt")}</dt>
                      <dd>{order.paidAt ? stamp(order.paidAt, language) : "—"}</dd>
                    </>}
                    <dt>{t("orders.package")}</dt>
                    <dd>{t(kinds.has("COMPANION")
                      ? kinds.has("HOTEL") ? "cart.hostHotel" : "cart.hostOnly"
                      : "nav.hotel")}</dd>
                    {kinds.has("COMPANION") && <>
                      <dt>{t("nav.concierge")}</dt>
                      <dd>{t("orders.coordination")}</dd>
                    </>}
                  </dl>
                  <h3>{t("orders.servicesTab")}</h3>
                  {order.items.map(item => (
                    <ServiceRow key={item.id} order={order} item={item} readOnly />
                  ))}
                  <dl className="booking-dialog-total">
                    <dt>{t("order.orderTotal")}</dt>
                    <dd>{formatMoney(order.totalAmount, order.currency, language)}</dd>
                  </dl>
                </>
              ) : detail.isError ? (
                <ErrorState error={detail.error} retry={() => void detail.refetch()} />
              ) : <p role="status">{t("common.loading")}</p>}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </article>
  );
}

function ServiceRow({ order, item, readOnly = false }: { order: Order; item: OrderItem; readOnly?: boolean }) {
  const { language, t } = useLanguage();
  const { refund, status, canRefund } = serviceState(order, item);
  const snapshot = item.serviceSnapshot;
  const host = item.type === "COMPANION";
  const title = String(
    (host ? snapshot.companionName : snapshot.hotelName) || item.title,
  );
  let schedule = t("order.quantity", { count: item.billingQuantity });
  if (host && snapshot.startsAt && snapshot.endsAt) {
    const start = new Date(String(snapshot.startsAt));
    const end = new Date(String(snapshot.endsAt));
    const timeZone = String(snapshot.timezone || "Asia/Shanghai");
    const time = new Intl.DateTimeFormat(language, {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const date = start.toLocaleDateString(language, {
      timeZone,
      month: "short",
      day: "numeric",
    });
    schedule = [
      date,
      time.formatRange(start, end),
      t("orders.hours", { count: item.billingQuantity }),
    ].join(" · ");
  } else if (snapshot.checkIn && snapshot.checkOut) {
    schedule = [snapshot.checkIn, snapshot.checkOut].join(" – ");
  }
  const label = refund
    ? statusLabel(t, refund.status, refundStatusMessages)
    : statusLabel(t, status, serviceStatusMessages);
  return (
    <section>
      <div>
        <h2>
          {t(host ? "nav.host" : "nav.hotel")} · {title}
        </h2>
        {order.status !== "PENDING_PAYMENT" && label && (
          <span className="status-pill" data-state={refund?.status ?? status}>
            {label}
          </span>
        )}
        <small>{schedule}</small>
      </div>
      <div>
        <strong>
          {formatMoney(item.lineTotalAmount, item.currency, language)}
        </strong>
        {!readOnly && canRefund && <OrderAction orderId={order.id} item={item} orderNumber={order.orderNumber} />}
      </div>
    </section>
  );
}

function PaymentPanel({ row }: { row: OrderSummary }) {
  const { t, language } = useLanguage();
  const client = useQueryClient();
  const [now, setNow] = useState(Date.now);
  const countdown = orderCountdown(row.paymentDueAt, new Date(now));
  useEffect(() => {
    if (countdown.expired) {
      const refresh = () =>
        void client.invalidateQueries({ queryKey: ["orders"], exact: true });
      refresh();
      const retry = window.setInterval(refresh, 5000);
      return () => window.clearInterval(retry);
    }
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [countdown.expired, client]);
  return (
    <footer>
      <div>
        <span>
          {t(
            countdown.expired
              ? "order.paymentWindowClosed"
              : "order.timeUntilAutomaticCancellation",
          )}
        </span>
        <strong>{countdown.label}</strong>
      </div>
      <div className="booking-deadline">
        <span>{t("order.paymentDeadline")}</span>
        {stamp(row.paymentDueAt, language)}
      </div>
      <p>
        {t(
          countdown.expired
            ? "order.waitingForAStatusUpdate"
            : "orders.paymentHint",
        )}
      </p>
      {!countdown.expired && (
        <div>
          <button className="button button-accent button-small" disabled>
            {t("orders.payNow")}
          </button>
          <OrderAction orderId={row.id} />
        </div>
      )}
    </footer>
  );
}
