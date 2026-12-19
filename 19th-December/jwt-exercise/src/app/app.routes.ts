import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { adminGuard } from './role-guard';
import { ticketsResolver } from './tickets-resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.Home)
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.Home)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    children: [
      { path: '', redirectTo: 'tickets', pathMatch: 'full' },
      {
        path: 'tickets',
        resolve: { tickets: ticketsResolver },
        loadComponent: () => import('./dashboard/tickets/tickets').then(m => m.Tickets)
      },
      {
        path: 'tickets/:id',
        loadComponent: () => import('./dashboard/ticket-details/ticket-details').then(m => m.TicketDetails)
      },
      {
        path: 'summary',
        canActivate: [adminGuard],
        resolve: { tickets: ticketsResolver },
        loadComponent: () => import('./dashboard/summary/summary').then(m => m.Summary)
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    resolve: { tickets: ticketsResolver },
    loadComponent: () => import('./admin/admin').then(m => m.Summary)
  },
  { path: '**', redirectTo: '' }
];
