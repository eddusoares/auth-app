import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  readonly isAuthenticated = signal<boolean>(false);
  readonly currentUser = signal<string | null>(null)
  readonly token = signal<string | null>(null);

  constructor() {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser) {
      this.isAuthenticated.set(true);
      this.currentUser.set(savedUser);
      this.token.set(savedToken);
    }
  }


  login(email: string, password: string): boolean {
    if (email === 'admin@blog.com' && password === '123456') {
      const fakeToken = 'eyJhbGciOiJIUzI1NiJ9.' + btoa(email) + '.fake-signature';
      this.isAuthenticated.set(true);
      this.currentUser.set(email);
      this.token.set(fakeToken);

      localStorage.setItem('token', fakeToken);
      localStorage.setItem('user', email);

      return true;
    }
    return false;

  }

  logout() {
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
    this.token.set(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

}
