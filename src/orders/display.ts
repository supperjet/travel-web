import type { Order, OrderItem, OrderStatus } from "./types";

export function orderGroup(status: OrderStatus) {
  if (status === "PENDING_PAYMENT") return "unpaid";
  if (["CLOSED", "COMPLETED", "CANCELLED", "REFUNDED"].includes(status)) return "ended";
  return "paid";
}

export function serviceState(order: Pick<Order, "status" | "refunds">, item: Pick<OrderItem, "id" | "status" | "refundPercent">) {
  const refund = order.refunds?.find(r =>
    r.orderItemId === item.id && !["REJECTED", "WITHDRAWN"].includes(r.status)
  );
  const status = item.status ?? "";
  const canRefund = order.status === "PAID" && !refund && (item.refundPercent ?? 0) > 0 &&
    ["PENDING_CONFIRM", "CONFIRMED", "NOT_STARTED", "STARTED", "IN_PROGRESS"].includes(status);
  return { refund, status, canRefund };
}
