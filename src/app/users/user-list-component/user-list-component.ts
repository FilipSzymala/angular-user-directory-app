import { Component, computed, inject, output, signal } from '@angular/core';
import { UserService } from '../user-service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { User } from '../user.model';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-user-list-component',
  imports: [FormsModule],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css',
})
export class UserListComponent {
  selectedUser = output<User>();

  private userService = inject(UserService);
  protected users = toSignal(this.userService.getUsers(), { initialValue: [] as User[] });

  protected searchString = signal<string>('');

  debouncedSearchString = toSignal(toObservable(this.searchString).pipe(debounceTime(500)));

  filteredUsers = computed<User[]>(() => {
    const currentSearch = this.debouncedSearchString();

    if (!currentSearch) {
      return this.users();
    }

    const searchCriterion = currentSearch.trim().toLowerCase();

    return this.users().filter((user) =>
      user.name.trim().toLowerCase().startsWith(searchCriterion),
    );
  });

  selectUser(user: User) {
    console.log(user);
    this.selectedUser.emit(user);
  }
}
