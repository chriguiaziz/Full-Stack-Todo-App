// Barre de navigation : titre et trois boutons
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [],
  selector: 'app-head-bar',
  styleUrl: './head-bar.css',
  templateUrl: './head-bar.html',
})
export class HeadBar {
  router = inject(Router);              // pour changer de page depuis le code
  authService = inject(AuthService);    // pour savoir si l'utilisateur est connecté

  goToTodoList() {
    this.router.navigate(['']);
  }

  goToAddTodo() {
    this.router.navigate(['new']);
  }

  // Le même bouton sert à Sign In et Sign Out
  goToSignIn() {
    if (this.authService.isConnected()) {
      this.authService.logout();        // détruit le token
    }
    this.router.navigate(['login']);
  }
}
