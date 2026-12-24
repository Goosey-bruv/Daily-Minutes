// import { Component, inject, signal } from '@angular/core';
// import { Employee } from './employee';

// @Component({
//   imports: [],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//   // employeeService = inject(Employee); //new Employee(); //dependency injection
//   // employees = this.employeeService.getEmp(); //null ref exception

  
// }

//using Employee employeeService instead of inject(Employee)
//causes tight coupling and could lead to breaking of code
//injection allows decoupling and is better 

import { Component } from '@angular/core';
import { Calc } from './calc/calc';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Calc],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}