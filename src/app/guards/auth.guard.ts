import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.currentUser()) return true;
  router.navigate(['/login']);
  return false;
};

export const roleGuard = (requiredRole: string): CanActivateFn =>
  () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    if (!auth.currentUser()) {
      router.navigate(['/login']);
      return false;
    }
    if (auth.hasRole(requiredRole)) return true;
    router.navigate(['/unauthorized']);
    return false;
  };
