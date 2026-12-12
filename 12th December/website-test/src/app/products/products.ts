import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductSer, Product } from '../product-ser';
import { CartSer } from '../cart-ser';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  private productService = inject(ProductSer);
  private route = inject(ActivatedRoute);
  cartService = inject(CartSer);

  allProducts: Product[] = this.productService.getProducts();
  filteredProducts: Product[] = [...this.allProducts];

  searchTerm = '';
  selectedCategory = 'All';
  maxPrice = 60000;

  ngOnInit(): void {
    // Reacts whenever URL query params change (e.g. ?q=laptop or ?category=Audio)
    this.route.queryParamMap.subscribe(params => {
      this.searchTerm = params.get('q') || '';
      this.selectedCategory = params.get('category') || 'All';
      this.applyFilters();
    });
  }

  applyFilters(): void {
    const query = this.searchTerm.toLowerCase();
    this.filteredProducts = this.allProducts.filter(p => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      const matchesCategory =
        this.selectedCategory === 'All' || p.category === this.selectedCategory;
      const matchesPrice = p.price <= this.maxPrice;

      return matchesQuery && matchesCategory && matchesPrice;
    });
  }
}