import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../core/services/auth';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('Logged in:', authService.isLoggedInSignal());
  console.log('Current role:', authService.getRole());

  if (!authService.isLoggedInSignal()) {
    return router.createUrlTree(['/login']);
  }

  if (authService.getRole() !== 'admin') {
    return router.createUrlTree(['/']);
  }

  return true;
};
