import { Component, computed, inject, signal } from '@angular/core';
import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-perfil',
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {
  private authService = inject(Auth);

  protected currentUser = this.authService.currentUser;
  protected nameUser = computed(()=> this.currentUser()?.split('@')[0] || '');
  protected avatarInitial = computed(() => this.nameUser().at(0)?.toUpperCase() || '') ;
  protected rememberUser = signal(localStorage.getItem('rememberUser') === 'true');


  toggleRememberUser(){
    this.rememberUser.update(v => !v);
    localStorage.setItem('rememberUser', `${this.rememberUser()}`);
  }

  


}
