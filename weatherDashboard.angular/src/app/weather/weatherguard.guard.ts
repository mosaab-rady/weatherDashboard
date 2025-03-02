import { CanActivateFn, Router } from '@angular/router';
import { CurrentlocationService } from '../services/currentlocation.service';
import { inject } from '@angular/core';

export const weatherguardGuard: CanActivateFn = (route, state) => {
  const currentLocationService = inject(CurrentlocationService);
  if (currentLocationService.CurrentLocation) {
    return true;
  } else {
    const router = inject(Router);
    router.navigate(['']);
    return false;
  }
};
