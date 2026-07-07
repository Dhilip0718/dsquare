import { Injectable, signal, computed, effect } from '@angular/core';
import { Product, CartItem } from '../models/product.model';

const CART_STORAGE_KEY = 'coco_cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<CartItem[]>([]);
  
  readonly items = this.cartItems.asReadonly();
  
  readonly itemCount = computed(() => 
    this.cartItems().reduce((count, item) => count + item.quantity, 0)
  );
  
  readonly subtotal = computed(() => 
    this.cartItems().reduce((total, item) => total + (item.product.price * item.quantity), 0)
  );
  
  readonly shippingCost = computed(() => 
    this.subtotal() >= 50 ? 0 : 5.95
  );
  
  readonly total = computed(() => 
    this.subtotal() + this.shippingCost()
  );

  readonly isEmpty = computed(() => this.cartItems().length === 0);

  constructor() {
    this.loadFromStorage();
    
    effect(() => {
      this.saveToStorage(this.cartItems());
    });
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.cartItems();
    const existingIndex = currentItems.findIndex(item => item.product.id === product.id);

    if (existingIndex >= 0) {
      const updatedItems = [...currentItems];
      updatedItems[existingIndex] = {
        ...updatedItems[existingIndex],
        quantity: updatedItems[existingIndex].quantity + quantity
      };
      this.cartItems.set(updatedItems);
    } else {
      this.cartItems.set([...currentItems, { product, quantity }]);
    }
  }

  removeFromCart(productId: number): void {
    this.cartItems.update(items => items.filter(item => item.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  incrementQuantity(productId: number): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      )
    );
  }

  decrementQuantity(productId: number): void {
    const item = this.cartItems().find(i => i.product.id === productId);
    if (item && item.quantity <= 1) {
      this.removeFromCart(productId);
    } else {
      this.cartItems.update(items =>
        items.map(i =>
          i.product.id === productId 
            ? { ...i, quantity: i.quantity - 1 } 
            : i
        )
      );
    }
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  getItemsForOrder() {
    return this.cartItems().map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const items = JSON.parse(stored) as CartItem[];
        this.cartItems.set(items);
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
    }
  }

  private saveToStorage(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  }
}
