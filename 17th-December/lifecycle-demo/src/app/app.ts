// import { Component, signal } from '@angular/core';
// import { Employee } from './employee/employee';

// @Component({
//   selector: 'app-root',
//   imports: [Employee],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   showEmployee = signal(false);
//   salary = signal(50000);
//   showComponent() {
//     this.showEmployee.set(true);
//   }
//   hideComponent() {
//     this.showEmployee.set(false);
//   }
//   increaseSalary() {
//     this.salary.update(value => value + 5000);
//   }
// }


//DIRECTIVE
// import { Component } from '@angular/core';
// import { Highlight } from './highlight';

// @Component({
//   selector: 'app-root',
//   imports: [Highlight],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

// }

//PIPES
// import { Component } from '@angular/core';
// import { MaskPipe } from './mask-pipe-pipe'; //implementing mask pipe
// import {
//   UpperCasePipe,
//   LowerCasePipe,
//   TitleCasePipe,
//   CurrencyPipe,
//   DatePipe,
//   DecimalPipe,
//   PercentPipe,
//   JsonPipe,
//   SlicePipe
// } from '@angular/common';

// @Component({
//   selector: 'app-root',
//   imports: [
//     UpperCasePipe,
//     LowerCasePipe,
//     TitleCasePipe,
//     CurrencyPipe,
//     DatePipe,
//     DecimalPipe,
//     PercentPipe,
//     JsonPipe,
//     SlicePipe, MaskPipe
//   ],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

//   // name = 'rahul sharma';
//   // salary = 50000;
//   // joiningDate = new Date(2026, 11, 17);
//   // performance = 0.85;
//   // rating = 4.56789;
//   // employee = {
//   //   id: 101,
//   //   name: 'Rahul Sharma',
//   //   department: 'IT'
//   // };

//   //mask pipe
//   policyNumber = '123456789012';
//   accNumber = '987654321098';
//   mobileNumber = '1234567890';

// }

//PIPE EXERCISE + CONTENT PROJECTION
import { Component } from '@angular/core';
import { PipeEx } from './pipe-ex/pipe-ex';
import { Card } from './card/card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PipeEx, Card],
  templateUrl: './app.html'
})
export class App {}