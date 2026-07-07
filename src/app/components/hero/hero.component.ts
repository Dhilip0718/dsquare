import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-20 right-10 w-64 h-64 bg-coco-peach-light rounded-full blur-3xl opacity-40"></div>
        <div class="absolute bottom-20 left-10 w-96 h-96 bg-coco-green-light rounded-full blur-3xl opacity-30"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-coco-cream to-transparent rounded-full opacity-50"></div>
      </div>

      <div class="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <!-- Text Content -->
          <div class="text-center lg:text-left animate-fade-in">
            <div class="inline-flex items-center bg-coco-cream px-4 py-2 rounded-full mb-6">
              <span class="w-2 h-2 bg-coco-green rounded-full mr-2"></span>
              <span class="text-sm font-medium text-coco-charcoal-light">100% BPA-Free & Eco-Friendly</span>
            </div>
            
            <h1 class="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-coco-charcoal leading-tight mb-6">
              Smart Lunches for
              <span class="text-gradient block">Little Explorers</span>
            </h1>
            
            <p class="text-lg sm:text-xl text-coco-charcoal-light leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Discover our collection of eco-friendly, leak-proof, and perfectly portioned lunchware designed for curious little hands and busy parents.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#products" class="btn-primary text-center">
                Explore Products
              </a>
              <a href="#insights" class="btn-secondary text-center">
                Learn More
              </a>
            </div>

            <!-- Trust Badges -->
            <div class="flex flex-wrap justify-center lg:justify-start gap-6 mt-10">
              <div class="flex items-center gap-2">
                <div class="w-10 h-10 bg-coco-green-light/30 rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-coco-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
                <span class="text-sm font-medium text-coco-charcoal">Food-Grade Safe</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-10 h-10 bg-coco-peach-light/50 rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                </div>
                <span class="text-sm font-medium text-coco-charcoal">Parent Approved</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-10 h-10 bg-coco-cream rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/>
                  </svg>
                </div>
                <span class="text-sm font-medium text-coco-charcoal">Eco-Friendly</span>
              </div>
            </div>
          </div>

          <!-- Hero Image -->
          <div class="relative animate-float">
            <div class="relative aspect-square max-w-lg mx-auto">
              <!-- Decorative elements -->
              <div class="absolute -top-4 -right-4 w-24 h-24 bg-coco-peach rounded-full opacity-60"></div>
              <div class="absolute -bottom-6 -left-6 w-32 h-32 bg-coco-green-light rounded-full opacity-50"></div>
              
              <!-- Main image container -->
              <div class="relative bg-white rounded-4xl shadow-soft-xl p-8 h-full flex items-center justify-center">
                <div class="text-center">
                  <!-- Placeholder for hero image -->
                  <div class="w-full aspect-square bg-gradient-to-br from-coco-cream to-coco-peach-light rounded-3xl flex items-center justify-center mb-4">
                    <svg class="w-32 h-32 text-coco-charcoal/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <p class="text-sm text-coco-charcoal-light">Place hero image in<br/><code class="bg-coco-cream px-2 py-1 rounded text-xs">/assets/images/hero-image.jpg</code></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#products" class="block p-2">
          <svg class="w-6 h-6 text-coco-charcoal-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </a>
      </div>
    </section>
  `,
  styles: []
})
export class HeroComponent {}
