import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { OrderDetails } from '../../models/product.model';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-coco-offwhite pt-24 pb-16">
      <div class="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Loading State -->
        <div *ngIf="isLoading()" class="text-center py-16">
          <div class="w-16 h-16 border-4 border-coco-cream border-t-coco-green rounded-full animate-spin mx-auto mb-4"></div>
          <p class="text-coco-charcoal-light">Loading order details...</p>
        </div>

        <!-- Error State -->
        <div *ngIf="error() && !isLoading()" class="text-center py-16">
          <div class="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
          </div>
          <h2 class="font-display font-bold text-2xl text-coco-charcoal mb-2">Something went wrong</h2>
          <p class="text-coco-charcoal-light mb-6">{{ error() }}</p>
          <a routerLink="/" class="btn-primary inline-block">Return to Shop</a>
        </div>

        <!-- Success State -->
        <div *ngIf="order() && !isLoading()" class="max-w-2xl mx-auto">
          <!-- Success Header -->
          <div class="text-center mb-8">
            <div class="w-24 h-24 bg-coco-green-light/30 rounded-full flex items-center justify-center mx-auto mb-6 animate-fade-in">
              <svg class="w-12 h-12 text-coco-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <h1 class="font-display font-bold text-3xl sm:text-4xl text-coco-charcoal mb-2">
              Thank you for your order!
            </h1>
            <p class="text-coco-charcoal-light text-lg">
              Your payment was successful. We'll send you a confirmation email shortly.
            </p>
          </div>

          <!-- Order Details Card -->
          <div class="bg-white rounded-3xl shadow-soft p-6 sm:p-8 mb-6">
            <div class="flex items-center justify-between mb-6 pb-6 border-b border-coco-cream">
              <div>
                <p class="text-sm text-coco-charcoal-light">Order Number</p>
                <p class="font-display font-bold text-lg text-coco-charcoal">
                  #{{ order()!.id.substring(0, 8).toUpperCase() }}
                </p>
              </div>
              <div class="text-right">
                <p class="text-sm text-coco-charcoal-light">Status</p>
                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-coco-green-light/30 text-coco-green">
                  <span class="w-2 h-2 bg-coco-green rounded-full mr-2"></span>
                  {{ order()!.status | titlecase }}
                </span>
              </div>
            </div>

            <!-- Order Items -->
            <div class="mb-6">
              <h3 class="font-semibold text-coco-charcoal mb-4">Order Items</h3>
              <div class="space-y-3">
                <div 
                  *ngFor="let item of order()!.items"
                  class="flex justify-between items-center p-3 bg-coco-cream/30 rounded-xl">
                  <div>
                    <p class="font-medium text-coco-charcoal">{{ item.name }}</p>
                    <p class="text-sm text-coco-charcoal-light">Qty: {{ item.quantity }}</p>
                  </div>
                  <p class="font-medium text-coco-charcoal">€{{ (item.price * item.quantity).toFixed(2) }}</p>
                </div>
              </div>
            </div>

            <!-- Total -->
            <div class="flex justify-between items-center pt-4 border-t border-coco-cream">
              <span class="font-display font-bold text-lg">Total Paid</span>
              <span class="font-display font-bold text-2xl text-coco-green">€{{ order()!.total.toFixed(2) }}</span>
            </div>

            <!-- Shipping Info -->
            <div class="mt-6 pt-6 border-t border-coco-cream">
              <h3 class="font-semibold text-coco-charcoal mb-2">Shipping to</h3>
              <p class="text-coco-charcoal-light">
                {{ order()!.shipping.firstName }} {{ order()!.shipping.lastName }}<br>
                {{ order()!.shipping.city }}
              </p>
            </div>

            <!-- Payment Method -->
            <div *ngIf="order()!.paymentMethod" class="mt-4 pt-4 border-t border-coco-cream">
              <h3 class="font-semibold text-coco-charcoal mb-2">Payment Method</h3>
              <p class="text-coco-charcoal-light capitalize">{{ order()!.paymentMethod }}</p>
            </div>
          </div>

          <!-- Next Steps -->
          <div class="bg-coco-cream/50 rounded-3xl p-6 sm:p-8 mb-6">
            <h3 class="font-display font-semibold text-lg text-coco-charcoal mb-4">What's Next?</h3>
            <ul class="space-y-3">
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 bg-coco-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <p class="text-coco-charcoal-light">You'll receive an order confirmation email shortly</p>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 bg-coco-cream rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span class="text-xs font-bold text-coco-charcoal">2</span>
                </div>
                <p class="text-coco-charcoal-light">We'll prepare your order for shipping within 1-2 business days</p>
              </li>
              <li class="flex items-start gap-3">
                <div class="w-6 h-6 bg-coco-cream rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span class="text-xs font-bold text-coco-charcoal">3</span>
                </div>
                <p class="text-coco-charcoal-light">You'll receive a tracking number once shipped</p>
              </li>
            </ul>
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a routerLink="/" class="btn-primary text-center">
              Continue Shopping
            </a>
            <button class="btn-secondary" (click)="printOrder()">
              <svg class="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
              </svg>
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class OrderSuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);

  order = signal<OrderDetails | null>(null);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() {
    const orderId = this.route.snapshot.queryParamMap.get('id');
    
    if (!orderId) {
      this.error.set('No order ID provided');
      this.isLoading.set(false);
      return;
    }

    this.loadOrder(orderId);
  }

  private loadOrder(orderId: string) {
    this.orderService.getOrder(orderId).subscribe({
      next: (order) => {
        this.order.set(order);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Failed to load order:', err);
        this.error.set('Failed to load order details');
        this.isLoading.set(false);
      }
    });
  }

  printOrder() {
    window.print();
  }
}
