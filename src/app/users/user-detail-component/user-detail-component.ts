import { Component, input } from '@angular/core';
import { User } from '../user.model';

@Component({
  selector: 'app-user-detail-component',
  imports: [],
  templateUrl: './user-detail-component.html',
  styleUrl: './user-detail-component.css',
})
export class UserDetailComponent {
  user = input.required<User | undefined>({ alias: 'user' });
}
