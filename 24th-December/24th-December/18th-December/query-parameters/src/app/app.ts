// import { Component, signal } from '@angular/core';
// import { RouterLink, RouterOutlet } from '@angular/router';

// @Component({
//   imports: [RouterOutlet, RouterLink],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//   protected readonly title = signal('query-parameters');
// }

// import { Component, signal } from '@angular/core';
// import { RouterLink, RouterOutlet } from '@angular/router';

// @Component({
//   imports: [RouterOutlet, RouterLink],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//   protected readonly title = signal('query-parameters');
// }

//eager and lazy loading
// import { Component } from '@angular/core';
// import { RouterLink, RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterLink, RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {}

//GUARDED ROUTE
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './auth-service';
@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  auth = inject(Auth);
  router = inject(Router);
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}