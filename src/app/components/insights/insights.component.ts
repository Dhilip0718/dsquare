import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-insights',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="insights" class="section-padding bg-coco-cream">
      <div class="container-max mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <span class="inline-block bg-white text-coco-charcoal px-4 py-2 rounded-full text-sm font-medium mb-4">
            The COCO Difference
          </span>
          <h2 class="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-coco-charcoal mb-4">
            Why COCO?
          </h2>
          <p class="text-coco-charcoal-light text-lg max-w-2xl mx-auto">
            We're not just selling lunch boxes. We're empowering the next generation 
            of independent, eco-conscious little humans.
          </p>
        </div>

        <!-- Three Pillars -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <!-- Safety First -->
          <div class="bg-white rounded-3xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 group">
            <div class="w-16 h-16 bg-coco-green-light/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-coco-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 class="font-display font-bold text-xl text-coco-charcoal mb-3">
              Safety First
            </h3>
            <p class="text-sm font-semibold text-coco-green uppercase tracking-wide mb-2">
              The COCO Standard
            </p>
            <p class="text-coco-charcoal-light leading-relaxed">
              Every COCO product is <strong>100% BPA-free</strong> and made with 
              <strong>food-grade silicone</strong> and <strong>Tritan materials</strong>. 
              We address the #1 concern parents have when buying lunchware — because 
              your child's health comes first.
            </p>
            <ul class="mt-4 space-y-2">
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                BPA, PVC & Phthalate Free
              </li>
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                FDA & LFGB Certified
              </li>
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Dishwasher Safe Materials
              </li>
            </ul>
          </div>

          <!-- Sustainability -->
          <div class="bg-white rounded-3xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 group">
            <div class="w-16 h-16 bg-coco-peach-light/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-display font-bold text-xl text-coco-charcoal mb-3">
              Sustainability
            </h3>
            <p class="text-sm font-semibold text-coco-green uppercase tracking-wide mb-2">
              Less Waste, More Future
            </p>
            <p class="text-coco-charcoal-light leading-relaxed">
              Position your family as part of the solution. COCO products are built to 
              <strong>replace single-use plastics</strong> and last for years, not weeks. 
              Durable construction means less waste and more savings.
            </p>
            <ul class="mt-4 space-y-2">
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Replaces 500+ Plastic Bags/Year
              </li>
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                5+ Year Durability Tested
              </li>
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Recyclable Packaging
              </li>
            </ul>
          </div>

          <!-- Independence for Kids -->
          <div class="bg-white rounded-3xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 group">
            <div class="w-16 h-16 bg-coco-cream rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="font-display font-bold text-xl text-coco-charcoal mb-3">
              Independence for Kids
            </h3>
            <p class="text-sm font-semibold text-coco-green uppercase tracking-wide mb-2">
              Designed for Little Hands
            </p>
            <p class="text-coco-charcoal-light leading-relaxed">
              Our <strong>Easy-Open latches</strong> are designed specifically for small 
              hands. Children can open their lunch independently, developing motor skills 
              and confidence during school lunch time.
            </p>
            <ul class="mt-4 space-y-2">
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Easy-Open Latch Design
              </li>
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Lightweight & Portable
              </li>
              <li class="flex items-center gap-2 text-sm text-coco-charcoal-light">
                <svg class="w-4 h-4 text-coco-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                Motor Skill Development
              </li>
            </ul>
          </div>
        </div>

        <!-- Features Grid -->
        <div class="bg-white rounded-3xl p-8 lg:p-12 shadow-soft">
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="w-14 h-14 bg-coco-green-light/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7 text-coco-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
              </div>
              <h4 class="font-semibold text-coco-charcoal mb-2">Leak-Proof Tech</h4>
              <p class="text-sm text-coco-charcoal-light">Advanced sealing keeps bags dry and food fresh</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 bg-coco-peach-light/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
              </div>
              <h4 class="font-semibold text-coco-charcoal mb-2">Easy-Clean Design</h4>
              <p class="text-sm text-coco-charcoal-light">Dishwasher safe with removable compartments</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 bg-coco-cream rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7 text-coco-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h4 class="font-semibold text-coco-charcoal mb-2">Temperature Control</h4>
              <p class="text-sm text-coco-charcoal-light">Keeps hot food hot, cold food cold for 6+ hours</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 bg-coco-green-light/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg class="w-7 h-7 text-coco-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </div>
              <h4 class="font-semibold text-coco-charcoal mb-2">Parent Tested</h4>
              <p class="text-sm text-coco-charcoal-light">Designed with feedback from real families</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: []
})
export class InsightsComponent {}
