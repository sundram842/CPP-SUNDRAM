import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from 'src/app/batch/models/user';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.scss'],
})
export class CartItemComponent {
  @Input({ required: true }) cartItem?: CartItem;

  @Input({ required: true }) customer?: User;

  @Output() sendImpersonationId = new EventEmitter<string>();

  ngOnInit() {
    if (this.customer?.id) {
      this.sendImperdsonationIdToCart();
    }
  }

  private sendImperdsonationIdToCart() {
    this.sendImpersonationId.emit(this.customer?.id);
  }
}
