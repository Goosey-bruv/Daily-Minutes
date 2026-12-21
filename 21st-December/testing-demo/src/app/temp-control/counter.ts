import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {

  count = signal(24);
  maxLimit = 30
  minLimit = 16
  increment() {
    this.count.update(value => (value < this.maxLimit ? value + 1 : value));
  }

  decrement() {
    this.count.update(value => (value > this.minLimit ? value - 1 : value));
  }

  reset(){
    this.count.update(value => 24)
  }

}
