import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Ticket } from './models/ticket.model';
import { TicketService } from './ticket-service';

export const ticketsResolver: ResolveFn<Ticket[]> = () => {
  return inject(TicketService).getTickets();
};
