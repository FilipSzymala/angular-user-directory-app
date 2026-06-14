import { Component, computed, inject, output, signal } from '@angular/core';
import { UserService } from '../service/user-service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { User } from '../user.model';
import { debounceTime } from 'rxjs';
import { MatInputModule } from '@angular/material/input';
import { MatList, MatListItem } from '@angular/material/list';

@Component({
  selector: 'app-user-list-component',
  imports: [FormsModule, MatInputModule, MatList, MatListItem],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css',
})
export class UserListComponent {
  selectedUser = output<User>();

  private userService = inject(UserService);
  protected users = toSignal(this.userService.getUsers(), { initialValue: [] as User[] });
  protected isLoading = this.userService.isLoading;

  protected searchString = signal<string>('');

  debouncedSearchString = toSignal(toObservable(this.searchString).pipe(debounceTime(500)), {
    initialValue: '',
  });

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
