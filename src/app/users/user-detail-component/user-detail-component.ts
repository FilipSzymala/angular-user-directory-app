import { Component, input } from '@angular/core';
import { User } from '../user.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-user-detail-component',
  imports: [MatCardModule, MatIconModule, MatDividerModule],
  templateUrl: './user-detail-component.html',
  styleUrl: './user-detail-component.css',
})
export class UserDetailComponent {
  user = input.required<User | undefined>({ alias: 'user' });
}
