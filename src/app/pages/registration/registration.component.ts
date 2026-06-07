import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-5">
            <div class="card border-0 shadow">
              <div class="card-body p-4">
                <h2 class="fw-bold text-center mb-4">Registration</h2>

                @if (errorMessage) {
                  <div class="alert alert-danger" role="alert">
                    {{ errorMessage }}
                  </div>
                }

                @if (successMessage) {
                  <div class="alert alert-success" role="alert">
                    {{ successMessage }}
                  </div>
                }

                <form [formGroup]="regForm" (ngSubmit)="onRegister()">
                  <div class="mb-3">
                    <label for="username" class="form-label fw-semibold">Username</label>
                    <input
                      type="text"
                      class="form-control"
                      id="username"
                      formControlName="username"
                      [class.is-invalid]="username?.invalid && username?.touched"
                    />
                    <div class="invalid-feedback">Username is required</div>
                  </div>

                  <div class="mb-3">
                    <label for="email" class="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      class="form-control"
                      id="email"
                      formControlName="email"
                      [class.is-invalid]="email?.invalid && email?.touched"
                    />
                    @if (email?.errors?.['required'] && email?.touched) {
                      <div class="invalid-feedback">Email is required</div>
                    }
                    @if (email?.errors?.['email'] && email?.touched) {
                      <div class="invalid-feedback">Enter a valid email</div>
                    }
                  </div>

                  <div class="mb-3">
                    <label for="password" class="form-label fw-semibold">Password</label>
                    <input
                      type="password"
                      class="form-control"
                      id="password"
                      formControlName="password"
                      [class.is-invalid]="password?.invalid && password?.touched"
                    />
                    <div class="invalid-feedback">Password is required</div>
                  </div>

                  <div class="mb-3">
                    <label for="confirmPassword" class="form-label fw-semibold">Confirm Password</label>
                    <input
                      type="password"
                      class="form-control"
                      id="confirmPassword"
                      formControlName="confirmPassword"
                      [class.is-invalid]="confirmPassword?.invalid && confirmPassword?.touched"
                    />
                    @if (confirmPassword?.errors?.['required'] && confirmPassword?.touched) {
                      <div class="invalid-feedback">Confirm your password</div>
                    }
                    @if (confirmPassword?.errors?.['passwordMismatch'] && confirmPassword?.touched) {
                      <div class="invalid-feedback">Passwords do not match</div>
                    }
                  </div>

                  <button
                    type="submit"
                    class="btn btn-primary w-100 fw-semibold py-2"
                    [disabled]="regForm.invalid"
                  >
                    Register
                  </button>
                </form>

                <p class="text-center mt-3 mb-0 text-muted">
                  Already have an account?
                  <a routerLink="/login" class="text-decoration-none fw-semibold">Login</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class RegistrationComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  errorMessage = '';
  successMessage = '';

  regForm = this.fb.group(
    {
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    { validators: this.passwordMatch }
  );

  get username() { return this.regForm.get('username'); }
  get email() { return this.regForm.get('email'); }
  get password() { return this.regForm.get('password'); }
  get confirmPassword() { return this.regForm.get('confirmPassword'); }

  private passwordMatch(control: AbstractControl) {
    const pw = control.get('password')?.value;
    const cpw = control.get('confirmPassword')?.value;
    return pw === cpw ? null : { passwordMismatch: true };
  }

  onRegister() {
    if (this.regForm.invalid) return;

    this.errorMessage = '';
    this.successMessage = '';

    const success = this.auth.register({
      username: this.regForm.value.username!,
      email: this.regForm.value.email!,
      password: this.regForm.value.password!,
    });

    if (success) {
      this.successMessage = 'Registration successful! Redirecting to login...';
      setTimeout(() => this.router.navigate(['/login']), 1500);
    } else {
      this.errorMessage = 'Username already exists';
    }
  }
}
