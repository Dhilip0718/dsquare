export interface Product {
  id: number;
  name: string;
  category: 'lunch-boxes' | 'accessories';
  insight: string;
  features: string[];
  image: string;
  price: number;
}

export interface CartItem {
  product: Product;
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

export interface OrderRequest {
  items: {
    productId: number;
    name: string;
    price: number;
    quantity: number;
  }[];
  shipping: ShippingInfo;
}

export interface OrderResponse {
  orderId: string;
  checkoutUrl: string;
}

export interface OrderDetails {
  id: string;
  status: 'pending' | 'paid' | 'failed' | 'cancelled' | 'expired';
  total: number;
  items: {
    productId: number;
    name: string;
    price: number;
    quantity: number;
  }[];
  shipping: {
    firstName: string;
    lastName: string;
    city: string;
  };
  paymentMethod?: string;
  createdAt: string;
  paidAt?: string;
}
