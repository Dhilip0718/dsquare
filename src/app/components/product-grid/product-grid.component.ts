import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="products" class="section-padding bg-white">
      <div class="container-max mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <span class="inline-block bg-coco-green-light/30 text-coco-green px-4 py-2 rounded-full text-sm font-medium mb-4">
            Our Collection
          </span>
          <h2 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-coco-charcoal mb-4">
            Explore COCO Products
          </h2>
          <p class="text-coco-charcoal-light text-lg max-w-2xl mx-auto">
            Every product is crafted with love, designed for safety, and built to last. 
            Perfect for school, daycare, and family adventures.
          </p>
        </div>

        <!-- Filter Tabs -->
        <div class="flex justify-center mb-10">
          <div class="inline-flex bg-coco-cream p-1.5 rounded-2xl">
            <button 
              *ngFor="let filter of filters"
              (click)="setActiveFilter(filter.value)"
              class="px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300"
              [ngClass]="{
                'bg-coco-charcoal text-white': activeFilter() === filter.value,
                'text-coco-charcoal hover:bg-coco-charcoal/10': activeFilter() !== filter.value
              }">
              {{ filter.label }}
            </button>
          </div>
        </div>

        <!-- Product Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <div 
            *ngFor="let product of filteredProducts(); let i = index"
            class="card group cursor-pointer"
            [style.animation-delay]="i * 100 + 'ms'">
            <!-- Product Image -->
            <div class="relative aspect-square bg-gradient-to-br from-coco-cream to-coco-peach-light/50 rounded-2xl mb-5 overflow-hidden">
              <!-- Placeholder -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center p-4">
                  <svg class="w-16 h-16 mx-auto text-coco-charcoal/15 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  <p class="text-xs text-coco-charcoal-light">{{ product.image }}</p>
                </div>
              </div>
              
              <!-- Category Badge -->
              <div class="absolute top-4 left-4">
                <span 
                  class="px-3 py-1 rounded-full text-xs font-medium"
                  [class.bg-coco-green-light]="product.category === 'lunch-boxes'"
                  [class.text-coco-charcoal]="product.category === 'lunch-boxes'"
                  [class.bg-coco-peach]="product.category === 'accessories'"
                  [class.text-coco-charcoal]="product.category === 'accessories'">
                  {{ product.category === 'lunch-boxes' ? 'Lunch Box' : 'Accessory' }}
                </span>
              </div>

              <!-- Hover overlay -->
              <div class="absolute inset-0 bg-coco-charcoal/0 group-hover:bg-coco-charcoal/5 transition-all duration-300"></div>
            </div>

            <!-- Product Info -->
            <div>
              <div class="flex items-start justify-between mb-2">
                <h3 class="font-display font-semibold text-xl text-coco-charcoal group-hover:text-coco-green transition-colors">
                  {{ product.name }}
                </h3>
                <span class="font-display font-bold text-lg text-coco-green whitespace-nowrap ml-2">
                  €{{ product.price.toFixed(2) }}
                </span>
              </div>
              
              <!-- COCO Insight -->
              <div class="bg-coco-cream/50 rounded-xl p-3 mb-4">
                <div class="flex items-start gap-2">
                  <svg class="w-4 h-4 text-coco-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                  </svg>
                  <div>
                    <span class="text-xs font-semibold text-coco-green uppercase tracking-wide">COCO Insight</span>
                    <p class="text-sm text-coco-charcoal-light mt-0.5">{{ product.insight }}</p>
                  </div>
                </div>
              </div>

              <!-- Features -->
              <div class="flex flex-wrap gap-2 mb-4">
                <span 
                  *ngFor="let feature of product.features"
                  class="text-xs bg-coco-offwhite text-coco-charcoal-light px-2 py-1 rounded-lg">
                  {{ feature }}
                </span>
              </div>

              <!-- Add to Cart Button -->
              <button 
                (click)="addToCart(product); $event.stopPropagation()"
                class="w-full btn-primary text-sm flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        <!-- View All / Checkout Button -->
        <div class="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12">
          <button class="btn-secondary">
            View All Products
            <svg class="w-5 h-5 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
          </button>
          <a 
            *ngIf="cartService.itemCount() > 0"
            href="/checkout"
            class="btn-accent flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            Checkout ({{ cartService.itemCount() }} items)
          </a>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class ProductGridComponent {
  cartService = inject(CartService);
  
  filters = [
    { label: 'All Products', value: 'all' },
    { label: 'Lunch Boxes', value: 'lunch-boxes' },
    { label: 'Accessories', value: 'accessories' }
  ];

  activeFilter = signal<string>('all');

  products: Product[] = [
    {
      id: 1,
      name: 'Aohea Two-Compartment Bento',
      category: 'lunch-boxes',
      insight: 'Perfect for portion control! The two compartments help parents pack balanced meals with the right amount of proteins and veggies.',
      features: ['Leakproof', 'Portion Control', 'Easy Clean'],
      image: '/assets/bento-box-1.jpg',
      price: 24.95
    },
    {
      id: 2,
      name: 'Insulated Two-Compartment Box',
      category: 'lunch-boxes',
      insight: 'Keeps food at the perfect temperature for up to 6 hours. Hot soups stay warm, cold fruits stay fresh!',
      features: ['Thermal Insulation', 'Hot & Cold', 'Vacuum Sealed'],
      image: '/assets/insulated-box.jpg',
      price: 34.95
    },
    {
      id: 3,
      name: '3-Compartment Hot Lunch Box',
      category: 'lunch-boxes',
      insight: 'Three separate sections mean more variety! Kids love choosing different foods, and this box keeps them all in place.',
      features: ['3 Compartments', 'Heat Retention', 'Variety Pack'],
      image: '/assets/3-compartment.jpg',
      price: 29.95
    },
    {
      id: 4,
      name: 'Leak-Proof Work/School Box',
      category: 'lunch-boxes',
      insight: 'Our most versatile design with easy-open latches that small hands can manage independently. Built for school independence!',
      features: ['Easy-Open Latch', '2 Compartments', 'Kid-Friendly'],
      image: '/assets/leakproof-box.jpg',
      price: 22.95
    },
    {
      id: 5,
      name: 'BPA-Free Custom Logo Bottle',
      category: 'accessories',
      insight: 'Staying hydrated is key for concentration. This bottle features a flip-top design that prevents spills in backpacks.',
      features: ['BPA-Free', 'Flip-Top', 'No Spill Design'],
      image: '/assets/water-bottle.jpg',
      price: 14.95
    },
    {
      id: 6,
      name: 'Anti-Choke Food Grade Accessory',
      category: 'accessories',
      insight: 'Designed specifically for infants with high-grade silicone that\'s gentle on gums. Safety tested for ages 6+ months.',
      features: ['Food-Grade Silicone', 'Anti-Choke', 'Infant Safe'],
      image: '/assets/baby-accessory.jpg',
      price: 12.95
    }
  ];

  filteredProducts = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.products;
    }
    return this.products.filter(p => p.category === filter);
  });

  setActiveFilter(filter: string) {
    this.activeFilter.set(filter);
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
