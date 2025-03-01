import { Injectable } from '@angular/core';
import { UserModel } from '../models/UserModel';
import { LoginModel } from '../models/LoginModel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { SignupModel } from '../models/SignupModel';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private _User: UserModel | null = null;
  constructor(private http: HttpClient) {}

  public get User(): UserModel | null {
    return this._User;
  }
  public set User(v: UserModel) {
    this._User = v;
  }

  // 1) login
  Login(model: LoginModel): Observable<UserModel> {
    return this.http.post<UserModel>(
      `${environment.apiUrl}/api/account/login`,
      model,
      {
        withCredentials: true,
      }
    );
  }

  // 2) signup
  Signup(model: SignupModel): Observable<object> {
    return this.http.post<object>(
      `${environment.apiUrl}/api/account/signup`,
      model,
      { withCredentials: true }
    );
  }

  // 3) logout
  Logout(): void {
    this.http
      .post(
        `${environment.apiUrl}/api/account/logout`,
        {},
        { withCredentials: true }
      )
      .subscribe({
        complete: () => {
          this._User = null;
        },
      });
  }
}
