import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-failed',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-coco-offwhite pt-24 pb-16">
      <div class="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-xl mx-auto text-center">
          <!-- Failed Icon -->
          <div class="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </div>

          <h1 class="font-display font-bold text-3xl sm:text-4xl text-coco-charcoal mb-4">
            Payment Failed
          </h1>
          <p class="text-coco-charcoal-light text-lg mb-8">
            Unfortunately, your payment could not be processed. Don't worry - no money has been charged.
          </p>

          <!-- Possible Reasons -->
          <div class="bg-white rounded-3xl shadow-soft p-6 sm:p-8 mb-8 text-left">
            <h3 class="font-semibold text-coco-charcoal mb-4">This might have happened because:</h3>
            <ul class="space-y-3 text-coco-charcoal-light">
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-coco-charcoal-light flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>The payment was cancelled or timed out</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-coco-charcoal-light flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>There were insufficient funds in your account</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-coco-charcoal-light flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>Your bank declined the transaction</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-5 h-5 text-coco-charcoal-light flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>There was a temporary technical issue</span>
              </li>
            </ul>
          </div>

          <!-- Error Message -->
          <div *ngIf="error()" class="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-left">
            <p class="text-red-600 text-sm">{{ error() }}</p>
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              *ngIf="orderId()"
              (click)="retryPayment()"
              [disabled]="isLoading()"
              class="btn-primary flex items-center justify-center gap-2 disabled:opacity-50">
              <span *ngIf="isLoading()">Processing...</span>
              <span *ngIf="!isLoading()">
                <svg class="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                Try Again
              </span>
            </button>
            <a routerLink="/" class="btn-secondary text-center">
              Return to Shop
            </a>
          </div>

          <!-- Help Section -->
          <div class="mt-12 pt-8 border-t border-coco-cream">
            <p class="text-coco-charcoal-light">
              Need help? Contact us at 
              <a href="mailto:support@coco.nl" class="text-coco-green hover:underline">support&#64;coco.nl</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class OrderFailedComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);

  orderId = signal<string | null>(null);
  isLoading = signal(false);
  error = signal<string | null>(null);

  ngOnInit() {
    const id = this.route.snapshot.queryParamMap.get('id');
    this.orderId.set(id);
  }

  retryPayment() {
    const id = this.orderId();
    if (!id) return;

    this.isLoading.set(true);
    this.error.set(null);

    this.orderService.retryPayment(id).subscribe({
      next: (response) => {
        window.location.href = response.checkoutUrl;
      },
      error: (err) => {
        console.error('Retry payment failed:', err);
        this.error.set('Failed to retry payment. Please try again or contact support.');
        this.isLoading.set(false);
      }
    });
  }
}
