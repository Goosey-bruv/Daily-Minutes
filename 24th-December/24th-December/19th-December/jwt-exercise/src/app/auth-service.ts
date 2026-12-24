import { Injectable } from '@angular/core';
import { Role, SessionUser } from './models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'helpdesk_session';

  login(role: Role): void {
    const session: SessionUser =
      role === 'admin'
        ? { username: 'demo-admin', role: 'admin' }
        : { username: 'demo-user', role: 'user' };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  getUser(): SessionUser | null {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  isAdmin(): boolean {
    return this.getUser()?.role === 'admin';
  }
}
