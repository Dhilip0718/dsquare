import createMollieClient from '@mollie/api-client';
import { Order } from '../models/order.model';

const mollieClient = createMollieClient({
  apiKey: process.env.MOLLIE_API_KEY || ''
});

export async function createPayment(order: Order) {
  const payment = await mollieClient.payments.create({
    amount: {
      currency: 'EUR',
      value: order.total.toFixed(2)
    },
    description: `COCO Order #${order.id.substring(0, 8).toUpperCase()}`,
    redirectUrl: `${process.env.FRONTEND_URL}/order/success?id=${order.id}`,
    webhookUrl: `${process.env.BACKEND_URL}/api/webhooks/mollie`,
    metadata: {
      orderId: order.id,
      customerEmail: order.shipping.email
    }
  });

  return payment;
}

export async function getPayment(paymentId: string) {
  const payment = await mollieClient.payments.get(paymentId);
  return payment;
}

export async function cancelPayment(paymentId: string) {
  try {
    const payment = await mollieClient.payments.cancel(paymentId);
    return payment;
  } catch (error) {
    console.error('Error cancelling payment:', error);
    return null;
  }
}

export async function getPaymentMethods() {
  const methods = await mollieClient.methods.list({
    amount: {
      currency: 'EUR',
      value: '10.00'
    }
  });
  return methods;
}
