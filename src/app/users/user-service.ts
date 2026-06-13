import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from './user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  getUsers(): Observable<User[]> {
    const API_URL = 'https://jsonplaceholder.typicode.com';
    return this.http.get<User[]>(API_URL + '/users');
  }
}
