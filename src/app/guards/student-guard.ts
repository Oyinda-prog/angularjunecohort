import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const studentGuard: CanActivateFn = (route, state) => {
  let user=JSON.parse(localStorage.getItem('angularcurrentuser')!)
   let router=inject(Router)
   if(!user){
     router.navigate(['/login'])
   }
  return true;
};
