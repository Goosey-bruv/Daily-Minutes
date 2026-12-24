import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';
import { TicketService } from '../ticket-service';
import { Ticket, TicketPriority } from '../models/ticket.model';
@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './tickets.html'
})
export class Tickets implements OnInit {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);
  auth = inject(AuthService);

  tickets: Ticket[] = [];
  selectedPriority = 'All';

  // New ticket form fields
  issue = '';
  department = 'IT';
  priority: TicketPriority = 'Medium';

  ngOnInit(): void {
    this.tickets = this.route.snapshot.data['tickets'] ?? [];
  }

  get filteredTickets(): Ticket[] {
    if (this.selectedPriority === 'All') {
      return this.tickets;
    }
    return this.tickets.filter(t => t.priority === this.selectedPriority);
  }

  submitTicket(): void {
    const user = this.auth.getUser();
    if (!this.issue.trim() || !user) return;

    this.ticketService.createTicket(this.issue.trim(), this.department, this.priority, user.username);
    this.ticketService.getTickets().subscribe(list => (this.tickets = list));
    this.issue = '';
  }
}
