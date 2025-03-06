import { Injectable } from '@angular/core';
import { UserModel } from '../models/UserModel';
import { LoginModel } from '../models/LoginModel';
import {
  BehaviorSubject,
  catchError,
  debounceTime,
  map,
  Observable,
  of,
} from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { SignupModel } from '../models/SignupModel';
import {
  AbstractControl,
  AsyncValidatorFn,
  ValidationErrors,
} from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private _User = new BehaviorSubject<UserModel | null>(null);
  private api: string = environment.apiUrl + '/api/account';
  constructor(private http: HttpClient) {}

  public get User(): Observable<UserModel | null> {
    return this._User.asObservable();
  }
  public set User(v: UserModel) {
    this._User.next(v);
  }

  // 1) login
  Login(model: LoginModel): Observable<UserModel> {
    return this.http.post<UserModel>(`${this.api}/login`, model, {
      withCredentials: true,
    });
  }

  // 2) signup
  Signup(model: SignupModel): Observable<UserModel> {
    return this.http.post<UserModel>(`${this.api}/signup`, model, {
      withCredentials: true,
    });
  }

  // 3) logout
  Logout(): void {
    this.http
      .post(`${this.api}/logout`, {}, { withCredentials: true })
      .subscribe({
        complete: () => {
          this._User.next(null);
        },
      });
  }

  // 4) check if email is used
  // Async Validator to check if the email is used
  emailAsyncValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value) {
        return of(null); // No email, so no validation
      }

      const email = control.value;

      // Call the API to check if the email is used
      return this.http
        .get<boolean>(`${this.api}/isEmailUsed?email=${email}`)
        .pipe(
          debounceTime(500), // Add a small delay to prevent multiple rapid requests
          map((isUsed) => (isUsed ? { emailUsed: true } : null)), // Return error if email is used
          catchError(() => of(null)) // Handle errors (e.g., network issues) gracefully
        );
    };
  }

  // 5) check if user is logedin
  IsLoggedIn() {
    var currentUser: UserModel | null = null;
    this.User.subscribe((u) => (currentUser = u));

    if (currentUser === null) {
      this.http
        .get<UserModel>(`${this.api}/isAuthenticted`, {
          withCredentials: true,
        })
        .subscribe({
          next: (e) => {
            this.User = e;
          },
          error: () => {},
        });
    }
  }
}
