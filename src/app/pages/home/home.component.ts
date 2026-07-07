import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';
import { ProductGridComponent } from '../../components/product-grid/product-grid.component';
import { InsightsComponent } from '../../components/insights/insights.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    ProductGridComponent,
    InsightsComponent
  ],
  template: `
    <app-hero />
    <app-product-grid />
    <app-insights />
  `,
  styles: []
})
export class HomeComponent {}
