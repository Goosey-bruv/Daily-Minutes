import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-calc',
  standalone: true,
  imports: [],
  styleUrl: './calc.css',
  templateUrl: './calc.html',
})
export class Calc {
  students = [
    { name: 'Rahul', marks: 85 },
    { name: 'Priya', marks: 72 },
    { name: 'David', marks: 45 },
    { name: 'Sneha', marks: 30 },
    { name: 'Arjun', marks: 95 }
  ];
  products = [
    { id: 101, name: 'Laptop', stock: 10 },
    { id: 102, name: 'Mouse', stock: 0 },
    { id: 103, name: 'Keyboard', stock: 3 },
    { id: 104, name: 'Monitor', stock: 15 }
  ];

  purchaseProduct(product: { id: number; name: string; stock: number }): void {
    if (product.stock > 0) {
      product.stock--;
    }
  }
  day = 1;
  daysList = [1, 2, 3, 4, 5, 6, 7];

  setDay(selectedDay: number): void {
    this.day = selectedDay;
  }

  // Exercise 5: City Management
  cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];
  showCities = true;

  deleteCity(index: number): void {
    this.cities.splice(index, 1);
  }

  clearAllCities(): void {
    this.cities = [];
  }

  toggleCities(): void {
    this.showCities = !this.showCities;
  }
}