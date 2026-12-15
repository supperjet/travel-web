import "../../styles/booking.less";
import "./index.less";
import { useState } from "react";
import type { OrderStatus } from "../../orders/types";
import { useLanguage } from "../../i18n/LanguageProvider";
import { useQuery } from "@tanstack/react-query";
import { Link } from "../../routing/navigation";

import { formatMoney } from "../../catalog/format";
import { EmptyState, ErrorState, LoadingState } from "../../components/AsyncState";
import { listOrders } from "../../orders/api";
import { orderStatusMessages } from "../../orders/statusMessages";

export function OrderListPage() {
  const { t, language } = useLanguage();
  const orders = useQuery({ queryKey: ["orders"], queryFn: () => listOrders() });
  const [tab, setTab] = useState<"services" | "orders">("orders");
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const records = orders.data?.data ?? [];
  const filtered = records.filter(order => tab === "services"
    ? ["PAID", "CONFIRMED", "PAID_PENDING_CONFIRMATION", "COMPLETED"].includes(order.status)
    : status === "all" || order.status === status);
  return <div className="trip-page order-page">
    <header className="trip-head"><div><h1>{t("orders.my")} <em>{t("orders.serviceEmphasis")}</em></h1>
      <div className="service-tabs">{(["services", "orders"] as const).map(value => <button key={value} aria-pressed={tab === value} onClick={() => setTab(value)}>{t(value === "orders" ? "orders.tab" : "orders.servicesTab")}</button>)}</div>
    </div></header>
    {tab === "orders" && records.length > 0 && <div className="order-filters" role="group" aria-label={t("orders.filters")}>
      <button aria-pressed={status === "all"} onClick={() => setStatus("all")}>{t("orders.all")}</button>
      {[...new Set(records.map(order => order.status))].map(value => <button key={value} aria-pressed={status === value} onClick={() => setStatus(value)}>{t(orderStatusMessages[value])}</button>)}
    </div>}
    {orders.isLoading && <LoadingState>{t("orders.loadingOrders")}</LoadingState>}
    {orders.isError && <ErrorState error={orders.error} retry={() => void orders.refetch()} />}
    {orders.data && filtered.length === 0 && <EmptyState action={<Link className="button button-accent" to="/companions#hosts">{t("companions.meetTheHosts")}</Link>}>{t(tab === "services" ? "orders.confirmedEmpty" : "orders.noBookingsYet")}</EmptyState>}
    <div className="trip-items order-list">{filtered.map((order) => <Link className="trip-item order-row" to={`/orders/${encodeURIComponent(order.id)}`} key={order.id}>
      <span className="status-pill">{t(orderStatusMessages[order.status])}</span>
      <div className="trip-item-copy"><p className="card-label">{order.orderNumber}</p><h2>{t("orders.serviceCount", { count: order.itemCount })}</h2><span>{new Date(order.createdAt).toLocaleString(language)}</span></div>
      <div className="trip-price"><span>{t("orders.orderAmount")}</span><strong>{formatMoney(order.totalAmount, order.currency, language)}</strong></div>
    </Link>)}</div>
  </div>;
}
