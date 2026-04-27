import { CanActivateFn ,Router } from '@angular/router';
import { inject } from '@angular/core';
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isAdmin = false;
  if (!isAdmin) {
    return true;
  }else {
    alert("Accès refusé !");
    router.parseUrl('/books');
  }
  return false
};
