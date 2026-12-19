import { CanDeactivateFn } from '@angular/router';

export const routeGuard: CanDeactivateFn<unknown> = () => {
  return true;
};
