import { Routes } from '@angular/router';
import { UserListComponent } from './users/user-list-component/user-list-component';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
];
