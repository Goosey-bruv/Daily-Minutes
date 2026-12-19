import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <h2>Dashboard</h2>
    <nav>
      <a routerLink="tickets">Tickets</a>
      @if (auth.isAdmin()) {
        <span> | </span>
        <a routerLink="summary">Summary</a>
      }
    </nav>
    <router-outlet></router-outlet>
  `
})
export class Dashboard {
  auth = inject(AuthService);
}