import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { Router } from '@angular/router';
import { VerifyOrder } from 'src/app/cart/models/order';
import { OrderData } from '../secure-payment/secure-payment.component';

@Component({
  selector: 'app-order-reason',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './order-reason.component.html',
  styleUrls: ['./order-reason.component.scss'],
})
export class OrderReasonComponent implements OnInit {
  public headerText?: string;

  public orderReason?: string;

  public orderId?: string;

  public data?: OrderData;

  public emailVerifyLoading = false;

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    this.data = navigation?.extras?.state?.data;
  }

  ngOnInit() {
    this.displayOrderReason();
  }

  private displayOrderReason() {
    if (this.data) {
      if (this.data?.errMsg === VerifyOrder.ERROR_PAYMEMT_INITIATED) {
        this.headerText = VerifyOrder.INITIATED_PAYMENT_HEADER_TEXT;
        this.orderReason = VerifyOrder.ERROR_PAYMEMT_INITIATED_TEXT;
      } else {
        this.headerText = VerifyOrder.COMPLETED_PAYMENT_HEADER_TEXT;
        this.orderReason = VerifyOrder.ERROR_PAYMEMT_COMPLETED_TEXT;
      }
    }
  }

  public navigateToOrderSummary() {
    this.router.navigate([`order/${this.data?.orderId}`]);
  }

  public navigateToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
