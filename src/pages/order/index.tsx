import "../../styles/booking.less";
import "./index.less";
import { useLanguage } from "../../i18n/LanguageProvider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { OrderNumber } from "../../orders/OrderNumber";
import { OrderAction } from "../../orders/OrderActions";
import { serviceState } from "../../orders/display";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { Link } from "../../routing/navigation";

import { formatMoney } from "../../catalog/format";
import { ErrorState, LoadingState } from "../../components/AsyncState";
import { FormError } from "../../components/FormError";
import { withdrawRefund, getOrder } from "../../orders/api";
import { orderCountdown, orderRefreshInterval } from "../../orders/order-countdown";
import { orderStatusMessages, paymentStatusMessages, refundStatusMessages, serviceStatusMessages, statusLabel } from "../../orders/statusMessages";

export function OrderDetailPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const [search] = useSearchParams();
  const orderId = params.orderId ?? search.get("id") ?? "";
  const queryClient = useQueryClient();
  const [now, setNow] = useState(() => Date.now());
  const orderQuery = useQuery({
    queryKey: ["orders", orderId],
    queryFn: () => getOrder(orderId),
    enabled: Boolean(orderId),
    refetchInterval: (query) => orderRefreshInterval(query.state.data?.order.status),
  });
  const refund = useMutation({
    mutationFn: withdrawRefund,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders", orderId] }),
  });
  const pendingOrder = orderQuery.data?.order.status === "PENDING_PAYMENT" ? orderQuery.data.order : null;

  useEffect(() => {
    if (!pendingOrder) return;
    const updateClock = () => setNow(Date.now());
    updateClock();
    const clock = window.setInterval(updateClock, 1_000);
    const remainingMs = Math.max(0, Date.parse(pendingOrder.paymentDueAt) - Date.now());
    const expiryRefresh = window.setTimeout(() => {
      updateClock();
      void orderQuery.refetch();
    }, remainingMs + 50);
    return () => {
      window.clearInterval(clock);
      window.clearTimeout(expiryRefresh);
    };
  }, [pendingOrder?.id, pendingOrder?.paymentDueAt, orderQuery.refetch]);

  if (orderQuery.isLoading) return <LoadingState>{t("orders.loadingOrders")}</LoadingState>;
  if (orderQuery.isError || !orderQuery.data) return <ErrorState error={orderQuery.error} retry={() => void orderQuery.refetch()} />;
  const order = orderQuery.data.order;
  const countdown = orderCountdown(order.paymentDueAt, new Date(now));
  return <div className="trip-page order-page">
    <header className="trip-head"><div><p className="eyebrow"><OrderNumber value={order.orderNumber} /></p><h1>{t("order.orderDetails")}</h1><p>{t("order.paymentNotice")}</p></div><span className="status-pill">{t(orderStatusMessages[order.status])}</span></header>
    <div className="trip-layout"><div className="trip-items">{order.items.map((item, index) => <article className="trip-item" key={item.id}>
      <span className="trip-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="trip-item-copy"><p className="card-label">{t(item.type === "COMPANION" ? "nav.host" : "nav.hotel")}</p><h2>{item.title}</h2><span>{t("order.quantity", { count: item.billingQuantity })}</span>
        {item.status && <p>{statusLabel(t, item.status, serviceStatusMessages)}</p>}
        {order.refunds?.filter(r=>r.orderItemId===item.id).map(r=><p key={r.id}>{statusLabel(t, r.status, refundStatusMessages)} · {formatMoney(r.amount,item.currency, language)}
          {r.status==="PENDING_REVIEW" && r.id && <button disabled={refund.isPending} onClick={()=>refund.mutate(r.id!)}>{t("order.withdrawRequest")}</button>}</p>)}
        {serviceState(order, item).canRefund && <OrderAction orderId={orderId} item={item} orderNumber={order.orderNumber} />}
</div>
      <div className="trip-price"><span>{t("order.confirmedAmount")}</span><strong>{formatMoney(item.lineTotalAmount, item.currency, language)}</strong></div>
    </article>)}</div>
    <aside className="trip-summary"><p className="card-label">{t("order.orderTotal")}</p><h2>{formatMoney(order.totalAmount, order.currency, language)}</h2>{order.status === "PENDING_PAYMENT" && <div className={`order-countdown ${countdown.expired ? "expired" : ""}`}><span>{t(countdown.expired ? "order.paymentWindowClosed" : "order.timeUntilAutomaticCancellation")}</span><strong>{countdown.expired ? t("order.waitingForAStatusUpdate") : countdown.label}</strong></div>}<p>{t("order.paymentDeadline")} · {new Date(order.paymentDueAt).toLocaleString(language)}</p><div><span>{t("order.paymentStatus")}</span><strong>{t(paymentStatusMessages[order.payment.status])}</strong></div>{order.refunds?.filter(r => !r.orderItemId).map(r => <p key="balance">{t(r.status === "SUCCEEDED" ? "status.refunded" : "status.refunding")} {formatMoney(r.amount,order.currency, language)}</p>)}<FormError error={refund.error} />{order.status === "PENDING_PAYMENT" && !countdown.expired && <OrderAction orderId={orderId} />}<Link className="text-link order-back" to="/orders">{t("order.backToOrders")}</Link></aside></div>
  </div>;
}
