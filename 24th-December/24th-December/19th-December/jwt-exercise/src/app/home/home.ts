import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>Home</h2>
    <p>Welcome to the IT Helpdesk Portal.</p>
    <a routerLink="/dashboard/tickets">Go to Dashboard</a>
  `
})
export class Home {}
