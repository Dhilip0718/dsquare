import { Component, signal, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header 
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      [class.bg-white]="isScrolled()"
      [class.shadow-soft]="isScrolled()"
      [class.bg-transparent]="!isScrolled()">
      <div class="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <!-- Logo -->
          <a routerLink="/" class="flex items-center space-x-2 group">
            <div class="w-10 h-10 sm:w-12 sm:h-12 bg-coco-charcoal rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105">
              <svg class="w-6 h-6 sm:w-7 sm:h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" fill="currentColor"/>
                <circle cx="8" cy="9" r="1.5" fill="#FAF9F6"/>
                <circle cx="12" cy="7" r="1.5" fill="#FAF9F6"/>
                <circle cx="16" cy="9" r="1.5" fill="#FAF9F6"/>
              </svg>
            </div>
            <span class="font-display font-bold text-xl sm:text-2xl text-coco-charcoal tracking-tight">COCO</span>
          </a>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center space-x-8">
            <a routerLink="/" fragment="products" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium">Products</a>
            <a routerLink="/" fragment="insights" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium">Why COCO</a>
            <a href="#" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium">About</a>
            <a href="#" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium">Contact</a>
          </nav>

          <!-- Cart & CTA -->
          <div class="hidden md:flex items-center gap-4">
            <!-- Cart Icon -->
            <a 
              routerLink="/checkout" 
              class="relative p-2 rounded-xl hover:bg-coco-cream transition-colors group">
              <svg class="w-6 h-6 text-coco-charcoal group-hover:text-coco-green transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span 
                *ngIf="cartService.itemCount() > 0"
                class="absolute -top-1 -right-1 w-5 h-5 bg-coco-green text-white text-xs font-bold rounded-full flex items-center justify-center">
                {{ cartService.itemCount() }}
              </span>
            </a>
            <a routerLink="/checkout" class="btn-primary text-sm">Checkout</a>
          </div>

          <!-- Mobile Cart & Menu -->
          <div class="flex md:hidden items-center gap-2">
            <!-- Mobile Cart -->
            <a 
              routerLink="/checkout" 
              class="relative p-2 rounded-xl hover:bg-coco-cream transition-colors">
              <svg class="w-6 h-6 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span 
                *ngIf="cartService.itemCount() > 0"
                class="absolute -top-1 -right-1 w-5 h-5 bg-coco-green text-white text-xs font-bold rounded-full flex items-center justify-center">
                {{ cartService.itemCount() }}
              </span>
            </a>
            
            <!-- Mobile Menu Button -->
            <button 
              class="p-2 rounded-xl hover:bg-coco-cream transition-colors"
              (click)="toggleMobileMenu()">
              <svg class="w-6 h-6 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path *ngIf="!mobileMenuOpen()" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                <path *ngIf="mobileMenuOpen()" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div 
          *ngIf="mobileMenuOpen()"
          class="md:hidden bg-white rounded-2xl shadow-soft-lg mt-2 p-4 animate-fade-in">
          <nav class="flex flex-col space-y-3">
            <a routerLink="/" fragment="products" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium py-2" (click)="closeMobileMenu()">Products</a>
            <a routerLink="/" fragment="insights" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium py-2" (click)="closeMobileMenu()">Why COCO</a>
            <a href="#" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium py-2" (click)="closeMobileMenu()">About</a>
            <a href="#" class="text-coco-charcoal hover:text-coco-green transition-colors font-medium py-2" (click)="closeMobileMenu()">Contact</a>
            <a routerLink="/checkout" class="btn-primary text-sm w-full mt-2 text-center" (click)="closeMobileMenu()">
              Checkout ({{ cartService.itemCount() }})
            </a>
          </nav>
        </div>
      </div>
    </header>
  `,
  styles: []
})
export class HeaderComponent {
  cartService = inject(CartService);
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }
}
