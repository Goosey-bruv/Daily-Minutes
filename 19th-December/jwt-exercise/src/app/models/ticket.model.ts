export type Role = 'user' | 'admin';
export type TicketStatus = 'Open' | 'Resolved' | 'Closed';
export type TicketPriority = 'High' | 'Medium' | 'Low';

export interface Ticket {
  id: number;
  issue: string;
  department: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdBy: string;
}

export interface SessionUser {
  username: string;
  role: Role;
}