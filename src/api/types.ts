// Response shapes of the ShopKart REST API (see shopkart-app/docs/API.md)

export type OrderStatus = 'PLACED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'PARTIALLY_REFUNDED' | 'REFUNDED';
export type PaymentMethod = 'CARD' | 'UPI' | 'WALLET' | 'COD';
export type RefundStatus = 'PENDING_APPROVAL' | 'PENDING' | 'PROCESSED' | 'FAILED' | 'REJECTED';
export type CancelReason = 'CUSTOMER_REQUEST' | 'DUPLICATE_ORDER' | 'PAYMENT_ISSUE' | 'ADDRESS_ISSUE' | 'OTHER';
export type RefundReason = 'DAMAGED_ITEM' | 'WRONG_ITEM' | 'MISSING_ITEM' | 'LATE_DELIVERY' | 'QUALITY_ISSUE' | 'OTHER';

export interface Refund {
  refundNumber: string;
  orderNumber: string;
  type: 'CANCELLATION' | 'PARTIAL' | 'FULL';
  amount: number;
  reason: string;
  status: RefundStatus;
  requestedBy: string;
  approvedBy: string | null;
  decisionNote: string | null;
  failureReason: string | null;
  createdAt: string;
  processedAt: string | null;
}

export interface Order {
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: string;
  orderTotal: number;
  placedAt: string;
  deliveredAt: string | null;
  cancelledAt: string | null;
  cancelReason: string | null;
  customer: { name: string; email: string; phone: string | null };
  items: { sku: string; productName: string; quantity: number; unitPrice: number; lineTotal: number }[];
  refundSummary: { refundedAmount: number; pendingAmount: number; refundableAmount: number };
  refunds: Refund[];
  history: { fromStatus: string | null; toStatus: string; changedBy: string; note: string | null; changedAt: string }[];
  actions: {
    canCancel: boolean;
    cancelBlockedReason: string | null;
    canAdvance: boolean;
    canRefund: boolean;
    refundBlockedReason: string | null;
  };
}

export interface OrderListResponse {
  data: Pick<Order, 'orderNumber' | 'status' | 'paymentMethod' | 'paymentStatus' | 'orderTotal' | 'placedAt'>[];
  pagination: { page: number; pageSize: number; totalItems: number; totalPages: number };
}

export interface ApiError {
  error: { code: string; message: string; details?: { field: string; message: string }[] };
}

export interface CreateOrderRequest {
  customerEmail: string;
  customerName?: string;
  paymentMethod: PaymentMethod;
  items: { sku: string; quantity: number }[];
}
