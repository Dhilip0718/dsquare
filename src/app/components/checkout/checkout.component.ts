import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { ShippingInfo } from '../../models/product.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen bg-coco-offwhite pt-24 pb-16">
      <div class="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="mb-8">
          <a routerLink="/" class="inline-flex items-center text-coco-charcoal-light hover:text-coco-green transition-colors mb-4">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
            Back to Shop
          </a>
          <h1 class="font-display font-bold text-3xl sm:text-4xl text-coco-charcoal">Checkout</h1>
        </div>

        <!-- Empty Cart State -->
        <div *ngIf="cartService.isEmpty()" class="text-center py-16">
          <div class="w-24 h-24 bg-coco-cream rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-12 h-12 text-coco-charcoal-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
          <h2 class="font-display font-bold text-2xl text-coco-charcoal mb-2">Your cart is empty</h2>
          <p class="text-coco-charcoal-light mb-6">Add some products to get started!</p>
          <a routerLink="/" class="btn-primary inline-block">Shop Now</a>
        </div>

        <!-- Checkout Content -->
        <div *ngIf="!cartService.isEmpty()" class="grid lg:grid-cols-3 gap-8">
          <!-- Left: Form -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Cart Items -->
            <div class="bg-white rounded-3xl shadow-soft p-6">
              <h2 class="font-display font-semibold text-xl text-coco-charcoal mb-4">Your Cart</h2>
              
              <div class="space-y-4">
                <div 
                  *ngFor="let item of cartService.items()"
                  class="flex items-center gap-4 p-4 bg-coco-cream/50 rounded-2xl">
                  <!-- Product Image Placeholder -->
                  <div class="w-20 h-20 bg-gradient-to-br from-coco-cream to-coco-peach-light/50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg class="w-8 h-8 text-coco-charcoal/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  
                  <!-- Product Info -->
                  <div class="flex-1 min-w-0">
                    <h3 class="font-semibold text-coco-charcoal truncate">{{ item.product.name }}</h3>
                    <p class="text-coco-green font-medium">€{{ item.product.price.toFixed(2) }}</p>
                  </div>
                  
                  <!-- Quantity Controls -->
                  <div class="flex items-center gap-2">
                    <button 
                      (click)="cartService.decrementQuantity(item.product.id)"
                      class="w-8 h-8 rounded-lg bg-white border border-coco-cream hover:border-coco-green transition-colors flex items-center justify-center">
                      <svg class="w-4 h-4 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                      </svg>
                    </button>
                    <span class="w-8 text-center font-medium">{{ item.quantity }}</span>
                    <button 
                      (click)="cartService.incrementQuantity(item.product.id)"
                      class="w-8 h-8 rounded-lg bg-white border border-coco-cream hover:border-coco-green transition-colors flex items-center justify-center">
                      <svg class="w-4 h-4 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                      </svg>
                    </button>
                  </div>
                  
                  <!-- Remove Button -->
                  <button 
                    (click)="cartService.removeFromCart(item.product.id)"
                    class="p-2 text-coco-charcoal-light hover:text-red-500 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Shipping Form -->
            <div class="bg-white rounded-3xl shadow-soft p-6">
              <h2 class="font-display font-semibold text-xl text-coco-charcoal mb-4">Shipping Information</h2>
              
              <form (ngSubmit)="onSubmit()" #checkoutForm="ngForm">
                <div class="grid sm:grid-cols-2 gap-4">
                  <!-- First Name -->
                  <div>
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">First Name *</label>
                    <input 
                      type="text" 
                      [(ngModel)]="shipping.firstName" 
                      name="firstName"
                      required
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all"
                      placeholder="John">
                  </div>
                  
                  <!-- Last Name -->
                  <div>
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">Last Name *</label>
                    <input 
                      type="text" 
                      [(ngModel)]="shipping.lastName" 
                      name="lastName"
                      required
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all"
                      placeholder="Doe">
                  </div>
                  
                  <!-- Email -->
                  <div class="sm:col-span-2">
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">Email *</label>
                    <input 
                      type="email" 
                      [(ngModel)]="shipping.email" 
                      name="email"
                      required
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all"
                      placeholder="john.doe@example.com">
                  </div>
                  
                  <!-- Phone -->
                  <div class="sm:col-span-2">
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">Phone</label>
                    <input 
                      type="tel" 
                      [(ngModel)]="shipping.phone" 
                      name="phone"
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all"
                      placeholder="+31 6 12345678">
                  </div>
                  
                  <!-- Address -->
                  <div class="sm:col-span-2">
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">Address *</label>
                    <input 
                      type="text" 
                      [(ngModel)]="shipping.address" 
                      name="address"
                      required
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all"
                      placeholder="Keizersgracht 123">
                  </div>
                  
                  <!-- City -->
                  <div>
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">City *</label>
                    <input 
                      type="text" 
                      [(ngModel)]="shipping.city" 
                      name="city"
                      required
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all"
                      placeholder="Amsterdam">
                  </div>
                  
                  <!-- Postal Code -->
                  <div>
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">Postal Code *</label>
                    <input 
                      type="text" 
                      [(ngModel)]="shipping.postalCode" 
                      name="postalCode"
                      required
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all"
                      placeholder="1015 CJ">
                  </div>
                  
                  <!-- Country -->
                  <div class="sm:col-span-2">
                    <label class="block text-sm font-medium text-coco-charcoal mb-1">Country *</label>
                    <select 
                      [(ngModel)]="shipping.country" 
                      name="country"
                      required
                      class="w-full px-4 py-3 bg-coco-cream/50 border border-transparent rounded-xl focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all">
                      <option value="NL">Netherlands</option>
                      <option value="BE">Belgium</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="LU">Luxembourg</option>
                      <option value="AT">Austria</option>
                    </select>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <!-- Right: Order Summary -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-3xl shadow-soft p-6 sticky top-24">
              <h2 class="font-display font-semibold text-xl text-coco-charcoal mb-4">Order Summary</h2>
              
              <!-- Summary Items -->
              <div class="space-y-3 mb-4">
                <div *ngFor="let item of cartService.items()" class="flex justify-between text-sm">
                  <span class="text-coco-charcoal-light">{{ item.product.name }} × {{ item.quantity }}</span>
                  <span class="font-medium">€{{ (item.product.price * item.quantity).toFixed(2) }}</span>
                </div>
              </div>
              
              <div class="border-t border-coco-cream pt-4 space-y-2">
                <div class="flex justify-between text-sm">
                  <span class="text-coco-charcoal-light">Subtotal</span>
                  <span>€{{ cartService.subtotal().toFixed(2) }}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-coco-charcoal-light">Shipping</span>
                  <span *ngIf="cartService.shippingCost() > 0">€{{ cartService.shippingCost().toFixed(2) }}</span>
                  <span *ngIf="cartService.shippingCost() === 0" class="text-coco-green font-medium">Free</span>
                </div>
                <div *ngIf="cartService.subtotal() < 50" class="text-xs text-coco-charcoal-light bg-coco-cream/50 p-2 rounded-lg">
                  Add €{{ (50 - cartService.subtotal()).toFixed(2) }} more for free shipping!
                </div>
              </div>
              
              <div class="border-t border-coco-cream mt-4 pt-4">
                <div class="flex justify-between font-display font-bold text-lg">
                  <span>Total</span>
                  <span class="text-coco-green">€{{ cartService.total().toFixed(2) }}</span>
                </div>
                <p class="text-xs text-coco-charcoal-light mt-1">Including VAT</p>
              </div>
              
              <!-- Payment Methods -->
              <div class="mt-6">
                <p class="text-sm font-medium text-coco-charcoal mb-3">Pay securely with</p>
                <div class="flex flex-wrap gap-2">
                  <div class="px-3 py-2 bg-coco-cream/50 rounded-lg text-xs font-medium text-coco-charcoal">iDEAL</div>
                  <div class="px-3 py-2 bg-coco-cream/50 rounded-lg text-xs font-medium text-coco-charcoal">Cards</div>
                  <div class="px-3 py-2 bg-coco-cream/50 rounded-lg text-xs font-medium text-coco-charcoal">Bancontact</div>
                  <div class="px-3 py-2 bg-coco-cream/50 rounded-lg text-xs font-medium text-coco-charcoal">SEPA</div>
                </div>
              </div>
              
              <!-- Error Message -->
              <div *ngIf="error()" class="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                {{ error() }}
              </div>
              
              <!-- Checkout Button -->
              <button 
                (click)="onSubmit()"
                [disabled]="isLoading() || !isFormValid()"
                class="w-full btn-primary mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                <span *ngIf="isLoading()">Processing...</span>
                <span *ngIf="!isLoading()">
                  <svg class="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                  Pay €{{ cartService.total().toFixed(2) }}
                </span>
              </button>
              
              <!-- Security Note -->
              <p class="text-xs text-coco-charcoal-light text-center mt-4">
                <svg class="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
                Secured by Mollie
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CheckoutComponent {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  router = inject(Router);

  isLoading = signal(false);
  error = signal<string | null>(null);

  shipping: ShippingInfo = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'NL'
  };

  isFormValid(): boolean {
    return !!(
      this.shipping.firstName &&
      this.shipping.lastName &&
      this.shipping.email &&
      this.shipping.address &&
      this.shipping.city &&
      this.shipping.postalCode &&
      this.shipping.country
    );
  }

  onSubmit() {
    if (!this.isFormValid()) {
      this.error.set('Please fill in all required fields');
      return;
    }

    if (this.cartService.isEmpty()) {
      this.error.set('Your cart is empty');
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);

    this.orderService.createOrder(this.shipping).subscribe({
      next: (response) => {
        this.cartService.clearCart();
        window.location.href = response.checkoutUrl;
      },
      error: (err) => {
        console.error('Order creation failed:', err);
        this.error.set('Failed to create order. Please try again.');
        this.isLoading.set(false);
      }
    });
  }
}
