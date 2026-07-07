import { Router, Request, Response } from 'express';
import { getPayment } from '../services/mollie.service';
import { ordersStore } from '../store/orders.store';
import { OrderStatus } from '../models/order.model';

export const webhooksRouter = Router();

webhooksRouter.post('/mollie', async (req: Request, res: Response) => {
  try {
    const { id: paymentId } = req.body;

    if (!paymentId) {
      console.warn('Webhook received without payment ID');
      res.status(400).send('Missing payment ID');
      return;
    }

    console.log(`Processing webhook for payment: ${paymentId}`);

    const payment = await getPayment(paymentId);
    const orderId = payment.metadata?.orderId as string;

    if (!orderId) {
      console.warn(`No order ID in payment metadata: ${paymentId}`);
      res.status(200).send('OK');
      return;
    }

    const order = ordersStore.get(orderId);

    if (!order) {
      console.warn(`Order not found: ${orderId}`);
      res.status(200).send('OK');
      return;
    }

    const previousStatus = order.status;
    const newStatus = mapPaymentStatus(payment.status);

    order.status = newStatus;
    order.paymentMethod = payment.method || undefined;
    order.updatedAt = new Date();

    if (newStatus === 'paid' && !order.paidAt) {
      order.paidAt = new Date();
      console.log(`Order ${orderId} marked as paid`);
      
      // Here you would typically:
      // - Send confirmation email
      // - Update inventory
      // - Trigger fulfillment
    }

    ordersStore.set(order.id, order);

    console.log(`Order ${orderId} status updated: ${previousStatus} -> ${newStatus}`);

    res.status(200).send('OK');
  } catch (error) {
    console.error('Webhook processing error:', error);
    res.status(500).send('Webhook processing failed');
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
