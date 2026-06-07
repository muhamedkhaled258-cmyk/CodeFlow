import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private router: Router) {}

  register(user: User): boolean {
    const existing = localStorage.getItem('user');
    if (existing) {
      const stored: User = JSON.parse(existing);
      if (stored.username === user.username) {
        return false;
      }
    }
    localStorage.setItem('user', JSON.stringify(user));
    return true;
  }

  login(username: string, password: string): boolean {
    const stored = localStorage.getItem('user');
    if (!stored) return false;

    const user: User = JSON.parse(stored);
    if (user.username === username && user.password === password) {
      localStorage.setItem('isLoggedIn', 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/home']);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
