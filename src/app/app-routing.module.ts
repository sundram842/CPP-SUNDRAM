import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './global/guards/auth.guard';
import { HeaderLink } from './global/models/global-constants';
import { ChangePasswordGuard } from './global/guards/forgot-password.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    loadComponent: () =>
      import('./layout/layout/layout.component').then((m) => m.LayoutComponent),
    pathMatch: 'prefix',
    children: [
      {
        path: 'verifyemail',
        loadComponent: () =>
          import(
            './global/components/email-verified/email-verified.component'
          ).then((m) => m.EmailVerifiedComponent),
      },
      {
        path: 'signup',
        loadComponent: () =>
          import('./global/components/onboarding/onboarding.component').then(
            (m) => m.OnboardingComponent,
          ),
      },
      {
        path: 'classes',
        data: { headerLink: HeaderLink.classes },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('./batch/batch.module').then((m) => m.BatchModule),
      },
      {
        path: 'locations',
        data: { headerLink: HeaderLink.locations },
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('./location/location.module').then((m) => m.LocationModule),
      },
      {
        path: '',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('./user/user.module').then((m) => m.UserModule),
      },
      {
        path: 'dashboard',
        data: { headerLink: HeaderLink.dashboard },

        canActivate: [AuthGuard],
        loadChildren: () =>
          import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
      },
      {
        path: 'checkout',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('./cart/cart.module').then((m) => m.CartModule),
      },
      {
        path: 'order/:orderId',
        canActivate: [AuthGuard],
        loadComponent: () =>
          import(
            './cart/components/order-summary/order-summary.component'
          ).then((m) => m.OrderSummaryComponent),
      },
      {
        path: 'notifications',
        data: { headerLink: HeaderLink.notifications },
        canActivate: [AuthGuard],
        loadComponent: () =>
          import(
            './global/components/view-all-notifications/view-all-notifications.component'
          ).then((m) => m.ViewAllNotificationsComponent),
      },
    ],
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./login/login.module').then((m) => m.LoginModule),
  },
  {
    path: 'account-registration-polices',
    loadComponent: () =>
      import(
        './global/components/account-registration-policies/account-registration-policies.component'
      ).then((m) => m.AccountRegistrationPoliciesComponent),
  },
  {
    path: 'terms-and-conditions-polices',
    loadComponent: () =>
      import(
        './global/components/term-and-condition/term-and-condition.component'
      ).then((m) => m.TermAndConditionComponent),
  },
  {
    path: 'privacy-polices',
    loadComponent: () =>
      import(
        './global/components/privacy-policy/privacy-policy.component'
      ).then((m) => m.PrivacyPolicyComponent),
  },
  {
    path: 'forgot-password/:step',
    canActivate: [ChangePasswordGuard],
    loadComponent: () =>
      import(
        './global/components/forgot-password/forgot-password.component'
      ).then((m) => m.ForgotPasswordComponent),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import(
        './global/components/forgot-password/forgot-password.component'
      ).then((m) => m.ForgotPasswordComponent),
  },
  {
    path: 'set-password',
    loadComponent: () =>
      import(
        './global/components/forgot-password/forgot-password.component'
      ).then((m) => m.ForgotPasswordComponent),
  },
  {
    path: 'payment',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import(
        './global/components/secure-payment/secure-payment.component'
      ).then((m) => m.SecurePaymentComponent),
  },
  {
    path: 'order-reason',
    loadComponent: () =>
      import('./global/components/order-reason/order-reason.component').then(
        (m) => m.OrderReasonComponent,
      ),
  },
  {
    path: '404',
    loadComponent: () =>
      import('./global/components/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./global/components/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
