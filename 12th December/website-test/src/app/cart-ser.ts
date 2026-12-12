import { Service, signal, computed } from '@angular/core';
import { Product } from './product-ser';

export interface CartItem{
    product: Product;
    quantity: number;
}

@Service()
export class CartSer {
    // Writable signal holding the current cart items
  items = signal<CartItem[]>([]);

  // Computed signals auto-recalculate whenever `items` changes
  totalCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));

  totalPrice = computed(() => this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0));

  addToCart(product: Product): void {
    this.items.update(current => {
      const existing = current.find(i => i.product.id === product.id);
      if (existing) {
        return current.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  }
  removefromcart(productId : number): void{
    this.items.update(current=>current.filter(i=>i.product.id !== productId));
  }
  clearcart(): void{
    this.items.set([]);
  }
}
