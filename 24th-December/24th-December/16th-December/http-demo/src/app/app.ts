import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './users/users';
import { PostManagement } from './post-management/post-management';
import { UserSearch } from './user-search/user-search';
import { loggingInterceptor } from './logging-interceptor';
import { headerInterceptor } from './header-interceptor';

@Component({
  imports: [RouterOutlet, Users, PostManagement, UserSearch],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');
}
