import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LoginModel } from '../../models/LoginModel';
import { AccountService } from '../../services/account.service';
import { Router, RouterModule } from '@angular/router';
import { LocationService } from '../../services/location.service';
import { LocationModel } from '../../models/LocationModel';
import { CurrentlocationService } from '../../services/currentlocation.service';
import { CommonModule } from '@angular/common';

interface ILoginForm {
  Email: FormControl<string>;
  Password: FormControl<string>;
}

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  LoginForm: FormGroup;
  /**
   *
   */
  constructor(
    private accountService: AccountService,
    private router: Router,
    private locationService: LocationService,
    private currentLocationService: CurrentlocationService
  ) {
    this.LoginForm = new FormGroup<ILoginForm>({
      Email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      Password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
  }

  OnSubmit() {
    if (this.LoginForm.valid) this.Login();
  }

  private Login() {
    const loginModel: LoginModel = {
      email: this.LoginForm.getRawValue().Email,
      password: this.LoginForm.getRawValue().Password,
    };

    this.accountService.Login(loginModel).subscribe({
      next: (u) => {
        this.accountService.User = u;
        // change current location to user default location
        this.changeCurrentLocationToUserDefaultLocation(u.id);
      },
      error: (e) => {
        console.log(e);
        this.LoginForm.setErrors({
          0: e.error?.detail || 'somthing went wrong try again later',
        });
      },
    });
  }

  changeCurrentLocationToUserDefaultLocation(userId: string) {
    this.locationService.GetUserLocations(userId).subscribe({
      next: (l) => {
        this.locationService.UserLocations = l;
      },
      error: () => {},
      complete: () => {
        let defaultUserLocation = this.locationService.UserLocations.find(
          (l) => l.isDefault
        );

        if (defaultUserLocation) {
          this.currentLocationService.ChangeCurrentLocation(
            defaultUserLocation
          );
        } else {
          this.router.navigate(['recent']);
        }
      },
    });

    // this.locationService.DefaultLocation(userId).subscribe({
    //   next: (l: LocationModel) => {
    //     this.currentLocationService.ChangeCurrentLocation(l);
    //     this.router.navigate(['weather']);
    //   },
    //   error: (e) => {
    //     this.router.navigate(['recent']);
    //   },
    // });
  }
}
