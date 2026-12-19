import { NgModule, inject } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { CanDeactivateGuard } from '../global/guards/can-deactivate-guard';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';

const routes: Routes = [
  {
    path: '',
    canDeactivate: [
      (component: CheckoutComponent) =>
        inject(CanDeactivateGuard).canDeactivate(component),
    ],
    component: CheckoutComponent,
  },
  { path: 'terms-conditions', component: TermsConditionsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CartRoutingModule {}
