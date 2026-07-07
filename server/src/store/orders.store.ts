import { Order } from '../models/order.model';

class OrdersStore {
  private orders: Map<string, Order> = new Map();

  get(id: string): Order | undefined {
    return this.orders.get(id);
  }

  set(id: string, order: Order): void {
    this.orders.set(id, order);
  }

  delete(id: string): boolean {
    return this.orders.delete(id);
  }

  getAll(): Order[] {
    return Array.from(this.orders.values());
  }

  findByPaymentId(paymentId: string): Order | undefined {
    return Array.from(this.orders.values()).find(order => order.paymentId === paymentId);
  }
}

export const ordersStore = new OrdersStore();
