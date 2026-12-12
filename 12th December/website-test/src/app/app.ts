import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartSer } from './cart-ser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private router = inject(Router);
  cartService = inject(CartSer);
  searchQuery = '';

  onSearch(): void {
    // Navigates to /products?q=term so any page can trigger a product search
    this.router.navigate(['/products'], {
      queryParams: { q: this.searchQuery.trim() || null }
    });
  }
}