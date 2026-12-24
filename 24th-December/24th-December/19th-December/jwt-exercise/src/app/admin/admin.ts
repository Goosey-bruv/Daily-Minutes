import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ticket } from '../models/ticket.model';

@Component({
  selector: 'app-summary',
  standalone: true,
  template: `
    <h3>Ticket Summary (Admin Only)</h3>
    <p>Total Tickets: {{ tickets.length }}</p>
    <p>Open: {{ countBy('Open') }}</p>
    <p>Resolved: {{ countBy('Resolved') }}</p>
    <p>Closed: {{ countBy('Closed') }}</p>
  `
})
export class Summary implements OnInit {
  private route = inject(ActivatedRoute);
  tickets: Ticket[] = [];

  ngOnInit(): void {
    this.tickets = this.route.snapshot.data['tickets'] ?? [];
  }

  countBy(status: string): number {
    return this.tickets.filter(t => t.status === status).length;
  }
}
