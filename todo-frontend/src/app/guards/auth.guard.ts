// Guard : décide si l'utilisateur peut ouvrir une route
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  // Token présent : accès autorisé. Sinon : redirection vers la page de connexion.
  // (Protection côté navigateur seulement : un vrai backend vérifie aussi le token.)
  return authService.hasToken() ? true : router.createUrlTree(['/login']);
};
