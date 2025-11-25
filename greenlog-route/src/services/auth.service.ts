
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly _isAuthenticated = signal<boolean>(sessionStorage.getItem('isAuthenticated') === 'true');

  isAuthenticated = this._isAuthenticated.asReadonly();

  login(username: string, password: string): boolean {
    // Mock authentication
    if (username === 'admin' && password === 'admin') {
      this._isAuthenticated.set(true);
      sessionStorage.setItem('isAuthenticated', 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    this._isAuthenticated.set(false);
    sessionStorage.removeItem('isAuthenticated');
  }
}
