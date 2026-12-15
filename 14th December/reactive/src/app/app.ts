import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveEmployee } from './reactive-employee/reactive-employee';
import { EmployeeSkills } from './employee-skills/employee-skills';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { Registration } from './registration/registration';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { CountdownTimerrxjs } from './countdown-timerrxjs/countdown-timerrxjs';

@Component({
  imports: [RouterOutlet, ReactiveEmployee, EmployeeSkills, PurchaseOrder, Registration, RxjsDemo, CountdownTimerrxjs],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive');
}
