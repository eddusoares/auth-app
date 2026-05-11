import { Component, inject } from '@angular/core';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private authService = inject(Auth);
  private router = inject(Router);

  protected currentUser = this.authService.currentUser;
  protected token = this.authService.token;
  
  onLogout(){
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
