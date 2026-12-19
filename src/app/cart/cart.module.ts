import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CartRoutingModule } from './cart-routing.module';
import { CartSummaryComponent } from './components/cart-summary/cart-summary.component';
import { CartItemComponent } from './components/cart-item/cart-item.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { SharedModule } from '../shared/shared.module';
import { RegistrationFeeComponent } from './components/registration-fee/registration-fee.component';
import { OrderDetailsComponent } from './components/order-details/order-details.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';

@NgModule({
  declarations: [
    CartSummaryComponent,
    CartItemComponent,
    CheckoutComponent,
    RegistrationFeeComponent,
    // OrderSummaryComponent,
    OrderDetailsComponent,
    TermsConditionsComponent,
  ],
  imports: [CommonModule, CartRoutingModule, SharedModule],
  exports: [OrderDetailsComponent, CartSummaryComponent],
})
export class CartModule {}
