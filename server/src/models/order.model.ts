export interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export type OrderStatus = 'pending' | 'paid' | 'failed' | 'cancelled' | 'expired' | 'refunded';

export interface Order {
  id: string;
  items: CartItem[];
  shipping: ShippingInfo;
  subtotal: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  paymentId?: string;
  paymentMethod?: string;
  createdAt: Date;
  updatedAt: Date;
  paidAt?: Date;
}

export interface CreateOrderRequest {
  items: CartItem[];
  shipping: ShippingInfo;
}

export interface OrderResponse {
  orderId: string;
  checkoutUrl: string;
}
