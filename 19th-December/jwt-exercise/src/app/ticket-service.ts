import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Ticket, TicketPriority, TicketStatus } from './models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private tickets: Ticket[] = [
    { id: 101, issue: 'Laptop not working', department: 'IT', priority: 'High', status: 'Open', createdBy: 'demo-user' },
    { id: 102, issue: 'VPN connection failed', department: 'Finance', priority: 'High', status: 'Open', createdBy: 'demo-user' },
    { id: 103, issue: 'Password reset', department: 'HR', priority: 'Low', status: 'Resolved', createdBy: 'demo-user' },
    { id: 104, issue: 'Printer not responding', department: 'HR', priority: 'Medium', status: 'Open', createdBy: 'demo-user' },
    { id: 105, issue: 'Software installation', department: 'IT', priority: 'Low', status: 'Resolved', createdBy: 'demo-user' }
  ];

  getTickets(): Observable<Ticket[]> {
    return of([...this.tickets]).pipe(delay(200)); // simulated network delay for resolver
  }

  getTicketById(id: number): Observable<Ticket | undefined> {
    return of(this.tickets.find(t => t.id === id));
  }

  createTicket(issue: string, department: string, priority: TicketPriority, createdBy: string): void {
    const nextId = this.tickets.length ? Math.max(...this.tickets.map(t => t.id)) + 1 : 101;
    this.tickets.push({
      id: nextId,
      issue,
      department,
      priority,
      status: 'Open',
      createdBy
    });
  }

  updateStatus(id: number, status: TicketStatus): void {
    const ticket = this.tickets.find(t => t.id === id);
    if (ticket) {
      ticket.status = status;
    }
  }
}
