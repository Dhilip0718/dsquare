import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./components/checkout/checkout.component').then(m => m.CheckoutComponent)
  },
  {
    path: 'order/success',
    loadComponent: () => import('./components/order-success/order-success.component').then(m => m.OrderSuccessComponent)
  },
  {
    path: 'order/failed',
    loadComponent: () => import('./components/order-failed/order-failed.component').then(m => m.OrderFailedComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
