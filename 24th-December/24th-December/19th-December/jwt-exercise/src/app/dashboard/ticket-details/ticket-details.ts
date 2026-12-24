import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../auth-service';
import { TicketService } from '../../ticket-service';
import { Ticket, TicketStatus } from '../../models/ticket.model';

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h3>Ticket Details</h3>
    @if (ticket) {
      <p><strong>ID:</strong> {{ ticket.id }}</p>
      <p><strong>Issue:</strong> {{ ticket.issue }}</p>
      <p><strong>Department:</strong> {{ ticket.department }}</p>
      <p><strong>Priority:</strong> {{ ticket.priority }}</p>
      <p><strong>Status:</strong> {{ ticket.status }}</p>
      <p><strong>Created By:</strong> {{ ticket.createdBy }}</p>

      @if (auth.isAdmin()) {
        <div style="margin: 12px 0;">
          <strong>Update Status: </strong>
          <button (click)="setStatus('Open')">Open</button>
          <button (click)="setStatus('Resolved')" style="margin-left: 6px;">Resolve</button>
          <button (click)="setStatus('Closed')" style="margin-left: 6px;">Close</button>
        </div>
      }
    } @else {
      <p>Ticket not found.</p>
    }
    <a routerLink="/dashboard/tickets">Back to Tickets</a>
  `
})
export class TicketDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);
  auth = inject(AuthService);

  ticket?: Ticket;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ticketService.getTicketById(id).subscribe(t => (this.ticket = t));
  }

  setStatus(status: TicketStatus): void {
    if (!this.ticket) return;
    this.ticketService.updateStatus(this.ticket.id, status);
    this.ticket = { ...this.ticket, status };
  }
}