import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AccountService } from '../services/account.service';
import { map } from 'rxjs';

export const AccountGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const router = inject(Router);

  return accountService.User.pipe(
    map((currentUser) => {
      if (currentUser !== null) {
        return true;
      }
      router.navigate(['login']);
      return false;
    })
  );
};
