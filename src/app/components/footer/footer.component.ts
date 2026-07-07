import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <footer class="bg-coco-charcoal text-white">
      <!-- Newsletter Section -->
      <div class="border-b border-white/10">
        <div class="container-max mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div class="max-w-2xl mx-auto text-center">
            <div class="inline-flex items-center bg-white/10 px-4 py-2 rounded-full mb-6">
              <svg class="w-4 h-4 mr-2 text-coco-peach" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              <span class="text-sm font-medium">Join the COCO Family</span>
            </div>
            <h3 class="font-display font-bold text-2xl sm:text-3xl mb-4">
              Get 15% Off Your First Order
            </h3>
            <p class="text-white/70 mb-8">
              Subscribe to our newsletter for exclusive deals, parenting tips, and new product launches.
            </p>
            
            <!-- Newsletter Form -->
            <form (submit)="onSubscribe($event)" class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                [(ngModel)]="email"
                name="email"
                placeholder="Enter your email"
                required
                class="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-coco-green focus:ring-2 focus:ring-coco-green/20 transition-all">
              <button 
                type="submit"
                class="px-6 py-3.5 bg-coco-green text-white font-medium rounded-2xl hover:bg-coco-green-light transition-all duration-300 hover:-translate-y-0.5">
                Subscribe
              </button>
            </form>
            
            <!-- Success Message -->
            <div *ngIf="subscribed()" class="mt-4 text-coco-green-light animate-fade-in">
              <svg class="w-5 h-5 inline-block mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              Thanks for subscribing! Check your inbox for your discount code.
            </div>
          </div>
        </div>
      </div>

      <!-- Main Footer -->
      <div class="container-max mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <!-- Brand Column -->
          <div class="col-span-2 md:col-span-1">
            <a href="#" class="flex items-center space-x-2 group mb-4">
              <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center transition-transform group-hover:scale-105">
                <svg class="w-6 h-6 text-coco-charcoal" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10" fill="currentColor"/>
                  <circle cx="8" cy="9" r="1.5" fill="#FAF9F6"/>
                  <circle cx="12" cy="7" r="1.5" fill="#FAF9F6"/>
                  <circle cx="16" cy="9" r="1.5" fill="#FAF9F6"/>
                </svg>
              </div>
              <span class="font-display font-bold text-xl tracking-tight">COCO</span>
            </a>
            <p class="text-white/60 text-sm leading-relaxed mb-4">
              Eco-friendly, durable, and child-safe lunchware designed for little explorers and busy parents.
            </p>
            <!-- Social Links -->
            <div class="flex gap-3">
              <a href="#" class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Shop Links -->
          <div>
            <h4 class="font-semibold mb-4">Shop</h4>
            <ul class="space-y-3">
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">All Products</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Lunch Boxes</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Water Bottles</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Accessories</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Gift Sets</a></li>
            </ul>
          </div>

          <!-- Support Links -->
          <div>
            <h4 class="font-semibold mb-4">Support</h4>
            <ul class="space-y-3">
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Contact Us</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">FAQs</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Shipping Info</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Returns</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Care Guide</a></li>
            </ul>
          </div>

          <!-- Company Links -->
          <div>
            <h4 class="font-semibold mb-4">Company</h4>
            <ul class="space-y-3">
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Our Story</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Sustainability</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Press</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Careers</a></li>
              <li><a href="#" class="text-white/60 hover:text-white transition-colors text-sm">Wholesale</a></li>
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p class="text-white/40 text-sm">
            © 2026 COCO. All rights reserved.
          </p>
          <div class="flex gap-6">
            <a href="#" class="text-white/40 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" class="text-white/40 hover:text-white transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: []
})
export class FooterComponent {
  email = '';
  subscribed = signal(false);

  onSubscribe(event: Event) {
    event.preventDefault();
    if (this.email) {
      this.subscribed.set(true);
      this.email = '';
    }
  }
}
