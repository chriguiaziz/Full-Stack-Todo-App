// Service d'authentification : connexion, déconnexion et token dans le localStorage
import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User } from '../interfaces/user';

// Pick = on ne garde que certains champs de l'interface User
type LoggedUser = Pick<User, 'id' | 'login' | 'token'>;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly tokenKey = 'token';

  // Signal : quand sa valeur change, les templates qui le lisent sont mis à jour
  isConnected = signal(this.hasToken());

  hasToken(): boolean {
    return localStorage.getItem(this.tokenKey) !== null;
  }

  login(login: string, password: string): Observable<LoggedUser> {
    return this.http.post<LoggedUser>('/api/users/login', { login, password }).pipe(
      // tap : action faite au passage, sans modifier la réponse
      tap((user) => {
        localStorage.setItem(this.tokenKey, user.token);
        this.isConnected.set(true);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isConnected.set(false);
  }
}
