import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-5">
            <div class="card border-0 shadow">
              <div class="card-body p-4">
                <h2 class="fw-bold text-center mb-4">Login</h2>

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

                <form (ngSubmit)="onLogin()" #loginForm="ngForm">
                  <div class="mb-3">
                    <label for="username" class="form-label fw-semibold">Username</label>
                    <input
                      type="text"
                      class="form-control"
                      id="username"
                      name="username"
                      [(ngModel)]="username"
                      required
                      #usernameInput="ngModel"
                      [class.is-invalid]="usernameInput.invalid && usernameInput.touched"
                    />
                    <div class="invalid-feedback">Username is required</div>
                  </div>

                  <div class="mb-3">
                    <label for="password" class="form-label fw-semibold">Password</label>
                    <input
                      type="password"
                      class="form-control"
                      id="password"
                      name="password"
                      [(ngModel)]="password"
                      required
                      #passwordInput="ngModel"
                      [class.is-invalid]="passwordInput.invalid && passwordInput.touched"
                    />
                    <div class="invalid-feedback">Password is required</div>
                  </div>

                  <button
                    type="submit"
                    class="btn btn-primary w-100 fw-semibold py-2"
                    [disabled]="loginForm.invalid"
                  >
                    Login
                  </button>
                </form>

                <p class="text-center mt-3 mb-0 text-muted">
                  Don't have an account?
                  <a routerLink="/registration" class="text-decoration-none fw-semibold">Register</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  successMessage = '';

  private auth = inject(AuthService);
  private router = inject(Router);

  onLogin() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.auth.login(this.username, this.password)) {
      this.successMessage = 'Login successful!';
      this.router.navigate(['/home']);
    } else {
      this.errorMessage = 'Invalid Username Or Password';
    }
  }
}
