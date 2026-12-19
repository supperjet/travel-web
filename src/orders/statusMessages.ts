import type { MessageKey, Translate } from "../i18n/messages";
import type { Order, OrderStatus } from "./types";

export const orderStatusMessages = {
  PAID:"status.paid",
  PENDING_PAYMENT: "status.awaitingPayment",
  PAID_PENDING_CONFIRMATION: "status.paidAwaitingConfirmation",
  CONFIRMED: "status.confirmed",
  REFUND_PENDING: "status.refundPending",
  CLOSED:"status.closed",
  REFUNDED: "status.refunded",
  COMPLETED: "status.completed",
  CANCELLED: "status.cancelled",
  DISPUTED: "status.disputed",
} satisfies Record<OrderStatus, MessageKey>;

export const serviceStatusMessages: Partial<Record<string, MessageKey>> = {CONFIRMED:"status.confirmed",COMPLETED:"status.completed",REFUNDED:"status.refunded",PENDING_CONFIRM:"orders.pending",NOT_STARTED:"status.notStarted",STARTED:"orders.started",IN_PROGRESS:"orders.inProgress",FINISHED:"status.completed",CANCELLED:"status.cancelled"};
export const refundStatusMessages: Partial<Record<string, MessageKey>> = {SUCCEEDED:"status.refunded",PENDING_REVIEW:"orders.requested",REJECTED:"status.rejected",WITHDRAWN:"status.voided",PROCESSING:"status.refunding",SUCCESS:"status.refunded",FAILED:"status.refundToBeRetried"};
export const paymentStatusMessages = {
  PENDING: "status.pending", SUCCESS: "status.success", CLOSED: "status.closed", UNPAID: "status.unpaid",
  PROCESSING: "status.processing", AUTHORIZED: "status.authorized", CAPTURED: "status.captured",
  VOIDED: "status.voided", FAILED: "status.failed", REFUNDED: "status.refunded", DISPUTED: "status.disputed",
} satisfies Record<Order["payment"]["status"], MessageKey>;

export function statusLabel(t: Translate, status: string, messages: Partial<Record<string, MessageKey>>) {
  const key = Object.hasOwn(messages, status) ? messages[status] : undefined;
  return key ? t(key) : status;
}
