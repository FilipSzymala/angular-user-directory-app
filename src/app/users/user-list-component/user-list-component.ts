import { Component, computed, inject, output, signal } from '@angular/core';
import { UserService } from '../user-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { User } from '../user.model';

@Component({
  selector: 'app-user-list-component',
  imports: [FormsModule],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css',
})
export class UserListComponent {
  selectedUser = output<User>();

  private userService = inject(UserService);
  protected searchString = signal<string>('');

  users = toSignal(this.userService.getUsers(), { initialValue: [] as User[] });

  filteredUsers = computed<User[]>(() => {
    if (!this.searchString()) {
      return this.users();
    }

    const searchCriterion = this.searchString().trim().toLowerCase();

    return this.users().filter((user) =>
      user.name.trim().toLowerCase().startsWith(searchCriterion),
    );
  });

  selectUser(user: User) {
    console.log(user);
    this.selectedUser.emit(user);
  }
}
