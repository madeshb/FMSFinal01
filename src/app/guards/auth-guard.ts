import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  
  const router = inject(Router);
  const token = localStorage.getItem("token");

  // Check if token exists
  if (token) {
    
    return true;
  }

  // If no token, redirect to login
  router.navigate(['/login']);
  return false;
};
