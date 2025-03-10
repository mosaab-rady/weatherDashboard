import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AccountService } from '../services/account.service';
import { map, of, switchMap, take } from 'rxjs';

export const AccountGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const router = inject(Router);

  return accountService.User.pipe(
    take(1), // Get the current user value
    switchMap((user) => {
      if (user) {
        return of(true);
      } else {
        // Call IsLoggedIn() to fetch the user before making a decision
        return accountService.IsLoggedIn().pipe(
          map((fetchedUser) => {
            if (fetchedUser) return true;
            router.navigate(['login']);
            return false;
          })
        );
      }
    })
  );
};
