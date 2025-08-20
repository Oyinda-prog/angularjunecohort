import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const userguardGuard: CanActivateFn = (route, state) => {
  let user=JSON.parse(localStorage.getItem('angularcurrentuser')!)
  let router=inject(Router);
  if(!user){
    alert('You are not logged in, please login to continue');
    router.navigate(['/signup']);
    return false;
  }
  return true;
};
