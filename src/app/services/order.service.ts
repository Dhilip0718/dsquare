import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderRequest, OrderResponse, OrderDetails, ShippingInfo } from '../models/product.model';
import { CartService } from './cart.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly apiUrl = '/api/orders';
  
  private http = inject(HttpClient);
  private cartService = inject(CartService);

  createOrder(shipping: ShippingInfo): Observable<OrderResponse> {
    const orderRequest: OrderRequest = {
      items: this.cartService.getItemsForOrder(),
      shipping
    };

    return this.http.post<OrderResponse>(this.apiUrl, orderRequest);
  }

  getOrder(orderId: string): Observable<OrderDetails> {
    return this.http.get<OrderDetails>(`${this.apiUrl}/${orderId}`);
  }

  retryPayment(orderId: string): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.apiUrl}/${orderId}/retry`);
  }
}
