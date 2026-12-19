import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { SessionService } from '../services/session-service/session.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard {
  constructor(
    private router: Router,
    private sessionService: SessionService,
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    //TODO: Need to check login status
    const atk = this.sessionService.accessToken;
    if (atk) {
      return true;
    } else {
      const { url }: { url: string } = state;
      const navigationExtras = url.includes('/payment')
        ? {}
        : { queryParams: { redirect: url } };
      this.router.navigate(['/login'], navigationExtras);
      return false;
    }
  }
}
