import "../../styles/booking.less";
import "./index.less";
import { useLanguage } from "../../i18n/LanguageProvider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { Link } from "../../routing/navigation";

import { formatMoney } from "../../catalog/format";
import { ErrorState, LoadingState } from "../../components/AsyncState";
import { FormError } from "../../components/FormError";
import { applyRefund, withdrawRefund, cancelOrder, getOrder } from "../../orders/api";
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
  const cancellation = useMutation({
    mutationFn: () => cancelOrder(orderId),
    onSuccess: (result) => {
      queryClient.setQueryData(["orders", orderId], result);
      void queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
  const [application,setApplication]=useState<{id:string;key:string}|null>(null);
  const [reason,setReason]=useState("");
  const refund=useMutation({mutationFn:(run:()=>Promise<unknown>)=>run(),onSuccess:async()=>{
    setApplication(null);setReason("");await queryClient.invalidateQueries({queryKey:["orders"]});
  }});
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
    <header className="trip-head"><div><p className="eyebrow">{order.orderNumber}</p><h1>{t("order.orderDetails")}</h1><p>{t("order.paymentNotice")}</p></div><span className="status-pill">{t(orderStatusMessages[order.status])}</span></header>
    <div className="trip-layout"><div className="trip-items">{order.items.map((item, index) => <article className="trip-item" key={item.id}>
      <span className="trip-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="trip-item-copy"><p className="card-label">{t(item.type === "COMPANION" ? "nav.host" : "nav.hotel")}</p><h2>{item.title}</h2><span>{t("order.quantity", { count: item.billingQuantity })}</span>
        {item.status && <p>{statusLabel(t, item.status, serviceStatusMessages)}</p>}
        {order.refunds?.filter(r=>r.orderItemId===item.id).map(r=><p key={r.id}>{statusLabel(t, r.status, refundStatusMessages)} · {formatMoney(r.amount,item.currency, language)}
          {r.status==="PENDING_REVIEW" && r.id && <button disabled={refund.isPending} onClick={()=>refund.mutate(()=>withdrawRefund(r.id!))}>{t("order.withdrawRequest")}</button>}</p>)}
        {item.type==="COMPANION" && order.status==="PAID" && !!item.refundPercent && !order.refunds?.some(r=>r.orderItemId===item.id && !["REJECTED","WITHDRAWN"].includes(r.status)) &&
          (application?.id!==item.id?<button onClick={()=>{setApplication({id:item.id,key:crypto.randomUUID()});setReason("");}}>{t("order.requestARefund")} · {item.refundPercent}%</button>:
          <form onSubmit={e=>{e.preventDefault();refund.mutate(()=>applyRefund(item.id,application.key,reason.trim()));}}>
          <label>{t("order.refundReason")}<input required minLength={3} maxLength={1000} value={reason} onChange={e=>{setReason(e.target.value);setApplication({id:item.id,key:crypto.randomUUID()});}}/></label>
          <button disabled={reason.trim().length<3||refund.isPending}>{t("order.submitRequest")}</button><button type="button" disabled={refund.isPending} onClick={()=>setApplication(null)}>{t("common.back")}</button></form>)}
        <FormError error={application?.id===item.id?refund.error:null}/>
</div>
      <div className="trip-price"><span>{t("order.confirmedAmount")}</span><strong>{formatMoney(item.lineTotalAmount, item.currency, language)}</strong></div>
    </article>)}</div>
    <aside className="trip-summary"><p className="card-label">{t("order.orderTotal")}</p><h2>{formatMoney(order.totalAmount, order.currency, language)}</h2>{order.status === "PENDING_PAYMENT" && <div className={`order-countdown ${countdown.expired ? "expired" : ""}`}><span>{t(countdown.expired ? "order.paymentWindowClosed" : "order.timeUntilAutomaticCancellation")}</span><strong>{countdown.expired ? t("order.waitingForAStatusUpdate") : countdown.label}</strong></div>}<p>{t("order.paymentDeadline")} · {new Date(order.paymentDueAt).toLocaleString(language)}</p><div><span>{t("order.paymentStatus")}</span><strong>{t(paymentStatusMessages[order.payment.status])}</strong></div>{order.refunds?.filter(r => !r.orderItemId).map(r => <p key="balance">{t(r.status === "SUCCEEDED" ? "status.refunded" : "status.refunding")} {formatMoney(r.amount,order.currency, language)}</p>)}<FormError error={cancellation.error ?? (!application ? refund.error : null)} />{order.status === "PENDING_PAYMENT" && <Dialog.Root><Dialog.Trigger className="button button-dark button-block" disabled={cancellation.isPending}>{t(cancellation.isPending ? "order.cancelling" : "order.cancelOrder")}</Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="order-confirm-overlay" /><Dialog.Content className="order-confirm" aria-describedby={undefined}><Dialog.Title>{t("order.confirmCancellation")}</Dialog.Title><div><Dialog.Close className="button button-ghost">{t("order.keepOrder")}</Dialog.Close><Dialog.Close className="button button-accent" onClick={() => cancellation.mutate()}>{t("order.cancelOrder")}</Dialog.Close></div></Dialog.Content></Dialog.Portal></Dialog.Root>}<Link className="text-link order-back" to="/orders">{t("order.backToOrders")}</Link></aside></div>
  </div>;
}
