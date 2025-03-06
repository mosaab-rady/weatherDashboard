import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { AccountService } from '../../services/account.service';
import { SignupModel } from '../../models/SignupModel';
import { UserModel } from '../../models/UserModel';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface ISignupForm {
  FirstName: FormControl<string>;
  LastName: FormControl<string>;
  Email: FormControl<string>;
  Password: FormControl<string>;
  ConfirmPassword: FormControl<string>;
}

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  SignupForm: FormGroup;

  /**
   *
   */
  constructor(private accountService: AccountService, private router: Router) {
    this.SignupForm = new FormGroup<ISignupForm>(
      {
        FirstName: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required],
        }),
        LastName: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required],
        }),
        Email: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required, Validators.email],
          asyncValidators: [accountService.emailAsyncValidator()],
          updateOn: 'blur',
        }),
        Password: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required, Validators.minLength(6)],
        }),
        ConfirmPassword: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required],
          updateOn: 'blur',
        }),
      },
      [this.CheckPassword('Password', 'ConfirmPassword')]
    );
  }

  CheckPassword(source: string, target: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const sourceCtrl = control.get(source);
      const targetCtrl = control.get(target);

      return sourceCtrl && targetCtrl && sourceCtrl.value !== targetCtrl.value
        ? { mismatch: true }
        : null;
    };
  }

  get passwordMatchError() {
    return (
      this.SignupForm.getError('mismatch') &&
      this.SignupForm.get('ConfirmPassword')?.touched
    );
  }

  onSubmit() {
    if (this.SignupForm.valid) this.signup();
  }

  private signup() {
    const formValues = this.SignupForm.getRawValue();
    const signupModel: SignupModel = {
      firstName: formValues.FirstName,
      lastName: formValues.LastName,
      email: formValues.Email,
      password: formValues.Password,
      confirmPassword: formValues.ConfirmPassword,
    };

    this.accountService.Signup(signupModel).subscribe({
      next: (u: UserModel) => {
        this.accountService.User = u;
        this.router.navigate(['']);
      },
      error: (err) => {
        // console.log(err);

        this.SignupForm.setErrors({
          0: err.error.errors || 'somthing went wrong try again later',
        });
      },
    });
  }
}
