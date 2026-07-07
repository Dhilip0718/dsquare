import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Order, CreateOrderRequest, OrderResponse, OrderStatus } from '../models/order.model';
import { createPayment, getPayment } from '../services/mollie.service';
import { ordersStore } from '../store/orders.store';

export const ordersRouter = Router();

const SHIPPING_COST = 5.95;
const FREE_SHIPPING_THRESHOLD = 50;

ordersRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { items, shipping } = req.body as CreateOrderRequest;

    if (!items || items.length === 0) {
      res.status(400).json({ error: 'Cart is empty' });
      return;
    }

    if (!shipping || !shipping.email) {
      res.status(400).json({ error: 'Shipping information is required' });
      return;
    }

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shippingCost;

    const order: Order = {
      id: uuidv4(),
      items,
      shipping,
      subtotal,
      shippingCost,
      total,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    ordersStore.set(order.id, order);

    const payment = await createPayment(order);

    order.paymentId = payment.id;
    ordersStore.set(order.id, order);

    const response: OrderResponse = {
      orderId: order.id,
      checkoutUrl: payment.getCheckoutUrl() || ''
    };

    res.status(201).json(response);
  } catch (error: any) {
    console.error('Error creating order:', error);
    
    // Log detailed Mollie error if available
    if (error?.response?.data) {
      console.error('Mollie API error:', JSON.stringify(error.response.data, null, 2));
    }
    
    const errorMessage = error?.message || 'Failed to create order';
    res.status(500).json({ error: errorMessage, details: error?.response?.data });
  }
});

ordersRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = ordersStore.get(id);

    if (!order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    if (order.paymentId) {
      try {
        const payment = await getPayment(order.paymentId);
        const newStatus = mapPaymentStatus(payment.status);
        
        if (order.status !== newStatus) {
          order.status = newStatus;
          order.paymentMethod = payment.method || undefined;
          order.updatedAt = new Date();
          
          if (newStatus === 'paid' && !order.paidAt) {
            order.paidAt = new Date();
          }
          
          ordersStore.set(order.id, order);
        }
      } catch (paymentError) {
        console.error('Error fetching payment status:', paymentError);
      }
    }

    res.json({
      id: order.id,
      status: order.status,
      total: order.total,
      items: order.items,
      shipping: {
        firstName: order.shipping.firstName,
        lastName: order.shipping.lastName,
        city: order.shipping.city
      },
      paymentMethod: order.paymentMethod,
      createdAt: order.createdAt,
      paidAt: order.paidAt
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

ordersRouter.get('/:id/retry', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = ordersStore.get(id);

    if (!order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    if (order.status === 'paid') {
      res.status(400).json({ error: 'Order is already paid' });
      return;
    }

    order.status = 'pending';
    order.updatedAt = new Date();

    const payment = await createPayment(order);
    order.paymentId = payment.id;
    ordersStore.set(order.id, order);

    res.json({
      orderId: order.id,
      checkoutUrl: payment.getCheckoutUrl() || ''
    });
  } catch (error) {
    console.error('Error retrying payment:', error);
    res.status(500).json({ error: 'Failed to retry payment' });
  }
});

function mapPaymentStatus(mollieStatus: string | undefined): OrderStatus {
  switch (mollieStatus) {
    case 'paid':
      return 'paid';
    case 'failed':
      return 'failed';
    case 'canceled':
      return 'cancelled';
    case 'expired':
      return 'expired';
    case 'pending':
    case 'open':
    case 'authorized':
    default:
      return 'pending';
  }
}
