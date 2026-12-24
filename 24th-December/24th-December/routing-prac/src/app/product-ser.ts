import { Service } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

@Service()
export class ProductSer {
    private products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, description: 'High-performance laptop for work and gaming.' },
    { id: 102, name: 'Smartphone', price: 25000, description: '5G smartphone with AMOLED display.' },
    { id: 103, name: 'Monitor', price: 12000, description: '24-inch Full HD IPS monitor.' },
    { id: 104, name: 'Keyboard', price: 1500, description: 'Mechanical wireless keyboard.' },
    { id: 105, name: 'Mouse', price: 800, description: 'Ergonomic optical mouse.' }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
