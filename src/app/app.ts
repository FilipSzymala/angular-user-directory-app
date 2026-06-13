import { Component, signal } from '@angular/core';
import { UserListComponent } from './users/user-list-component/user-list-component';
import { UserDetailComponent } from './users/user-detail-component/user-detail-component';
import { User } from './users/user.model';

@Component({
  selector: 'app-root',
  imports: [UserListComponent, UserDetailComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('user-directory-app');
  protected selectedUser = signal<User | undefined>(undefined);
}
