import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductSer, Product } from '../product-ser';
import { CartSer } from '../cart-ser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private productService = inject(ProductSer);
  cartService = inject(CartSer);
  featuredProducts: Product[] = this.productService.getProducts().slice(0, 4);
}