import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, single } from 'rxjs';
import { User } from './user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://jsonplaceholder.ticode.com';

  error = signal<string | null>(null);

  getUsers(): Observable<User[]> {
    this.error.set(null);

    return this.http.get<User[]>(this.apiUrl + '/users').pipe(
      catchError((err) => {
        console.error({
          name: err.name || '',
          cause: err.cause || '',
          message: err.message || '',
          stack: err.stack || '',
        });
        this.error.set('Encountered error while fetching data, check console for more details.');

        return of([] as User[]);
      }),
    );
  }
}
