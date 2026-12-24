import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveEmployee } from './reactive-employee/reactive-employee';
import { EmployeeSkills } from './employee-skills/employee-skills';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { Registration } from './registration/registration';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { CountdownTimerrxjs } from './countdown-timerrxjs/countdown-timerrxjs';
import { RxjsExercise } from './rxjs-exercise/rxjs-exercise';
import { SubjectDemo } from './subject/subject';
import { Products } from './products/products';
import { Cart } from './cart/cart';
//import { CartService } from './cart-service';
import { CricketScore } from './cricket-score/cricket-score';

@Component({
  imports: [RouterOutlet, ReactiveEmployee, EmployeeSkills, PurchaseOrder,
     Registration, RxjsDemo, CountdownTimerrxjs, RxjsExercise, SubjectDemo, 
     Products, Cart, CricketScore],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive');
  showCart = signal(true);

  toggleCart() {
    this.showCart.update(value => !value);
  }
  // if value is true, it will become false and vice versa
}
