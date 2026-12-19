import { expect, it } from "vitest";
import { orderGroup, serviceState } from "./display";


const item = { id: "host", refundPercent: 50, status: "STARTED" };
const order = { status: "PAID" } as const;

it("groups paid, unpaid and ended orders", () => {
  expect(orderGroup("PAID")).toBe("paid");
  expect(orderGroup("PENDING_PAYMENT")).toBe("unpaid");
  expect(orderGroup("CLOSED")).toBe("ended");
  expect(orderGroup("COMPLETED")).toBe("ended");
});

it.each(["PENDING_CONFIRM", "CONFIRMED", "NOT_STARTED", "STARTED", "IN_PROGRESS"])(
  "allows eligible paid services in %s", status => {
    expect(serviceState(order, { ...item, status }).canRefund).toBe(true);
  }
);

it.each(["PENDING_REVIEW", "PROCESSING", "FAILED", "SUCCESS"])(
  "blocks duplicate refunds only for the affected service in %s", status => {
    const updated = { ...order, refunds: [{ orderItemId: item.id, amount: "100", status }] };
    expect(serviceState(updated, item).canRefund).toBe(false);
    expect(serviceState(updated, { ...item, id: "other" }).canRefund).toBe(true);
  }
);

it("hides refund actions on final services and orders", () => {
  for (const status of ["FINISHED", "COMPLETED", "REFUNDED", "CANCELLED"]) {
    expect(serviceState(order, { ...item, status }).canRefund).toBe(false);
  }
  expect(serviceState({ ...order, status: "CLOSED" }, item).canRefund).toBe(false);
  expect(serviceState(order, { ...item, refundPercent: 0 }).canRefund).toBe(false);
});
