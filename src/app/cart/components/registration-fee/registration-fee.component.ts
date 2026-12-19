import { Component, Input } from '@angular/core';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-registration-fee',
  templateUrl: './registration-fee.component.html',
  styleUrls: ['./registration-fee.component.scss'],
})
export class RegistrationFeeComponent {
  @Input({ required: true }) cartItem?: CartItem;
}
