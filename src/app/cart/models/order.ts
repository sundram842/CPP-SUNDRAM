import { Injectable } from '@angular/core';
import { CartItem, CartItemAdapter } from './cart-item';
import { PriceBreakup, PriceBreakupAdapter } from './price-breakup';
import { Adapter } from 'src/app/global/utils/adapter';
import { User, UserAdapter } from 'src/app/batch/models/user';

export class Order {
  id!: string;

  paidOn?: Date;

  customer?: User;

  orderReference?: string;

  items?: CartItem[];

  priceBreakUp?: PriceBreakup;

  status?: string;
}

@Injectable({
  providedIn: 'root',
})
export class OrderAdapter implements Adapter<Order> {
  adapt(data: any): Order {
    const order = new Order();
    try {
      order.id = data.id;
      order.paidOn = data.paidOn;
      order.customer = data.customer
        ? new UserAdapter().adapt(data.customer)
        : data.customer;
      order.orderReference = data.orderReference;
      order.items =
        data.items && data.items.length
          ? data.items.map((batch: any) => new CartItemAdapter().adapt(batch))
          : [];
      order.status = data.paymentDetails?.status;
      order.priceBreakUp = data.priceBreakUp
        ? new PriceBreakupAdapter().adapt(data.priceBreakUp)
        : undefined;
    } catch (e) {
      console.log(e);
    }
    return order;
  }
}

export enum PaymentStatus {
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  INITIATED = 'initiated',
}

export enum RewardPoints {
  USED_REWARDS_POINTS = 'usedRewardPoints',
}

export enum VerifyOrder {
  ERROR_PAYMEMT_INITIATED = 'error_order_payment_initiated',
  COMPLETED_PAYMENT_HEADER_TEXT = "Double Payment is Not Needed! You're All Set. ",
  INITIATED_PAYMENT_HEADER_TEXT = 'Already Paid? Your Payment Might Be Processing.',
  ERROR_PAYMEMT_COMPLETED_TEXT = "We noticed you're trying to pay for a batch you're already paid for. Your payment for this batch has already been received, and no amount was deducted. No additional payment is required!",
  ERROR_PAYMEMT_INITIATED_TEXT = "Looks like you're trying to pay for a batch you're already paid for! Don't worry, if you recently attempted a payment, it's likely being processed. Rest assured, no amount has been deducted from your account during this process.",
  ERROR_PAYMEMT_COMPLETED = 'error_student_already_enrolled_for_batch',
}
