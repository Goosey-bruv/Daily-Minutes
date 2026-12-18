import { Component, inject } from '@angular/core';
import { AuthService } from '../auth';
import { User } from '../auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.html'
})
export class Profile {
  private auth = inject(AuthService);
  user: User | null = this.auth.getUser();
}
