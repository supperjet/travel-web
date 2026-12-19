export type OrderStatus = "PAID" | "PENDING_PAYMENT" | "PAID_PENDING_CONFIRMATION" | "CONFIRMED" |
  "REFUND_PENDING" | "REFUNDED" | "CLOSED" | "COMPLETED" | "CANCELLED" | "DISPUTED";

export interface OrderItem {
  id: string;
  status?:string|null; refundPercent?:number|null;
  type: "HOTEL" | "COMPANION";
  title: string;
  billingQuantity: number;
  baseUnitAmount: string;
  pricingAdjustmentAmount: string;
  serviceFeeAmount: string;
  lineTotalAmount: string;
  currency: string;
  serviceSnapshot: Record<string, unknown>;
  termsSnapshot: Record<string, unknown>;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  currency: string;
  subtotalAmount: string;
  serviceFeeAmount: string;
  totalAmount: string;
  paymentDueAt: string;
  paidAt?: string | null;
  companionServices?: Array<{orderItemId:string; reservationStatus:string; progress:"NOT_STARTED"|"DEPARTED"|"IN_PROGRESS"|"ENDED"}>;
  refunds?: Array<{id?:string;orderItemId: string | null; amount: string; status: string}>;
  items: OrderItem[];
  payment: {
    id: string;
    paymentNo: string;
    status: "PENDING"|"SUCCESS"|"CLOSED"|"UNPAID" | "PROCESSING" | "AUTHORIZED" | "CAPTURED" | "VOIDED" | "FAILED" | "REFUNDED" | "DISPUTED";
    provider: string;
    amountDue: string;
    currency: string;
  };
}

export interface OrderSummary {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  currency: string;
  totalAmount: string;
  paymentDueAt: string;
  createdAt: string;
  itemCount: number;
}

export type CreateOrderItem = {
  type: "HOTEL";
  ratePlanId: string;
  checkIn: string;
  checkOut: string;
  roomCount: number;
  guestCount: number;
} | {
  type: "COMPANION";
  serviceId: string;
  availabilityIds: string[];
  meetingPoint?: Record<string, unknown>;
};

export interface CreateOrderInput {
  items: CreateOrderItem[];
  reorderedFromOrderId?: string;
}
