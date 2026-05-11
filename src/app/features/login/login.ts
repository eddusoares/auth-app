import { Component, inject, signal } from '@angular/core';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(Auth);

  protected readonly email = signal<string>('');
  protected readonly password = signal<string>('');
  protected readonly error = signal<boolean>(false);

  private router = inject(Router);

  onLogin(email: string, password: string){
    if(this.authService.login(email, password)) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error.set(true);
    }
  }

  onEmailInput(event: Event){
    this.email.set((event.target as HTMLInputElement).value);
  }

  onPasswordInput(event: Event){
    this.password.set((event.target as HTMLInputElement).value);
  }

}
