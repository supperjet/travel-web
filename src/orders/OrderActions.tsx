import { OrderNumber } from "./OrderNumber";
import * as Dialog from "@radix-ui/react-dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { X } from "lucide-react";
import { formatMoney } from "../catalog/format";
import { serviceStatusMessages, statusLabel } from "./statusMessages";
import { useState } from "react";
import { FormError } from "../components/FormError";
import { useLanguage } from "../i18n/LanguageProvider";
import { applyRefund, cancelOrder } from "./api";
import type { OrderItem } from "./types";

type ActionProps = { orderId: string } & (
  | { item: OrderItem; orderNumber: string }
  | { item?: never; orderNumber?: never }
);

function refundableAmount(item: OrderItem) {
  const basisPoints = BigInt(Math.round((item.refundPercent ?? 0) * 100));
  return ((BigInt(item.lineTotalAmount) * basisPoints + 5000n) / 10000n).toString();
}

export function OrderAction({ orderId, item, orderNumber }: ActionProps) {
  const { t, language } = useLanguage();
  const client = useQueryClient();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [key, setKey] = useState("");
  const action = useMutation({
    mutationFn: async () => {
      if (item) {
        await applyRefund(item.id, key, reason.trim());
      } else {
        const result = await cancelOrder(orderId);
        client.setQueryData(["orders", orderId], result);
      }
    },
    onError: () => {
      if (item) toast.error(t("refund.submitFailed"));
    },
    onSuccess: async () => {
      if (item) toast.success(t("refund.submitted"));
      await Promise.all([
        client.invalidateQueries({ queryKey: ["orders", orderId] }),
        client.invalidateQueries({ queryKey: ["orders"], exact: true }),
      ]);
      setOpen(false);
    },
  });
  const label = t(item ? "order.requestARefund" : "order.cancelOrder");
  return <Dialog.Root open={open} onOpenChange={next => {
    if (action.isPending) return;
    action.reset();
    setReason("");
    setOpen(next);
  }}>
    <Dialog.Trigger className="button button-ghost button-small" disabled={action.isPending}>{label}</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className={item ? "refund-overlay" : "order-confirm-overlay"} />
      <Dialog.Content className={item ? "refund-dialog" : "order-confirm"} aria-describedby={undefined}>
        {item && <p className="refund-kicker">{t("refund.request")}</p>}
        <Dialog.Title>{item ? t("refund.title") : t("order.confirmCancellation")}</Dialog.Title>
        <form onSubmit={event => {
          event.preventDefault();
          if (!action.isPending) action.mutate();
        }}>
          {item && <>
            <dl>
              <dt>{t("refund.order")}</dt><dd><OrderNumber value={orderNumber} /></dd>
              <dt>{t("refund.state")}</dt><dd>{statusLabel(t, item.status ?? "", serviceStatusMessages)}</dd>
              <dt>{t("refund.amount")}</dt>
              <dd>{item.refundPercent}% · {formatMoney(refundableAmount(item), item.currency, language)}</dd>
            </dl>
            <label>{t("refund.reason")} <span aria-hidden="true">*</span>
              <textarea required minLength={3} maxLength={1000} disabled={action.isPending}
                placeholder={t("refund.placeholder")}
                value={reason} onChange={event => {
                  event.target.setCustomValidity(event.target.value.trim().length < 3 ? t("refund.minimum") : "");
                  setReason(event.target.value);
                  setKey(crypto.randomUUID());
                }} />
            </label>
          </>}
          {!item && <FormError error={action.error} />}
          <div className="order-action-buttons">
            {item && <button type="submit" className="button button-accent" disabled={action.isPending}>
              {t(action.isPending ? "refund.submitting" : "order.submitRequest")}
            </button>}
            <Dialog.Close type="button" className="button button-ghost" disabled={action.isPending}>
              {t(item ? "refund.cancel" : "order.keepOrder")}
            </Dialog.Close>
            {!item && <button type="submit" className="button button-accent" disabled={action.isPending}>
              {t("order.cancelOrder")}
            </button>}
          </div>
        </form>
        {item && <Dialog.Close className="refund-close" aria-label={t("refund.close")} disabled={action.isPending}>
          <X size={19} strokeWidth={1.5} />
        </Dialog.Close>}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
