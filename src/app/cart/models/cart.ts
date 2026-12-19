import { Injectable } from '@angular/core';
import { Plan, PlanAdapter } from 'src/app/batch/models/plan';
import { User, UserAdapter } from 'src/app/batch/models/user';
import { Adapter } from 'src/app/global/utils/adapter';
import { PriceBreakup, PriceBreakupAdapter } from './price-breakup';
import { CartItem, CartItemAdapter } from './cart-item';

export class Cart {
  items?: CartItem[];

  plan?: Plan;

  customer?: User;

  formDate?: Date;

  toDate?: Date;

  priceBreakUp?: PriceBreakup;

  usableCreditPoints?: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartAdapter implements Adapter<Cart> {
  adapt(data: any): Cart {
    const cart = new Cart();
    try {
      cart.items =
        data.items && data.items.length
          ? data.items.map((batch: any) => new CartItemAdapter().adapt(batch))
          : [];
      let plan =
        typeof data.plan === 'string' ? JSON.parse(data.plan) : data.plan;
      if (Array.isArray(plan)) {
        plan = plan[0];
      }
      cart.plan = data.plan ? new PlanAdapter().adapt(plan) : {};
      cart.customer = data.customer
        ? new UserAdapter().adapt(data.customer)
        : data.customer;
      cart.formDate = data.from ? new Date(data.from) : undefined;
      cart.toDate = data.to ? new Date(data.to) : undefined;
      cart.usableCreditPoints = data.usableCreditPoints ?? 0;
      cart.priceBreakUp = data.priceBreakUp
        ? new PriceBreakupAdapter().adapt(data.priceBreakUp)
        : undefined;
    } catch (e) {
      console.log(e);
    }
    return cart;
  }
}

export class CartPreviewReqBody {
  batchId?: number;

  customer?: string;

  rewardPoints?: number;

  plan?: Plan;

  bindInput(batchId: number, customer: string, plan: Plan): CartPreviewReqBody {
    this.batchId = batchId;
    this.customer = customer;
    if (plan && !plan.default) {
      this.plan = plan;
    }
    return this;
  }

  bindUserData(
    batchId: number,
    customer: string,
    rewardPoints: number,
    plan: Plan,
  ): CartPreviewReqBody {
    this.batchId = batchId;
    this.customer = customer;
    this.rewardPoints = rewardPoints;
    if (plan && !plan.default) {
      this.plan = plan;
    }
    return this;
  }
}

export class CreateOrderReqBody {
  paymentTrackId!: string;

  paymentRef!: number;

  items!: CartItem[];

  customer!: string;

  usedCreditPoints?: number;

  //todo: need to add type for enrollmentAnswers-  saikeerthi
  enrollmentAnswers!: any;

  bindInput(
    paymentTrackId: string,
    paymentRef: number,
    items: CartItem[],
    customer: string,
    enrollmentAnswer: any,
  ): CreateOrderReqBody {
    this.paymentTrackId = paymentTrackId;
    this.paymentRef = paymentRef;
    this.items =
      items && items.length
        ? items.filter((item) => item.includeInOrderRequest)
        : [];
    this.customer = customer;
    this.enrollmentAnswers = enrollmentAnswer;
    return this;
  }

  bindData(
    paymentTrackId: string,
    paymentRef: number,
    items: CartItem[],
    customer: string,
    usedCreditPoints: number,
    enrollmentAnswer: any,
  ): CreateOrderReqBody {
    this.paymentTrackId = paymentTrackId;
    this.paymentRef = paymentRef;
    this.items =
      items && items.length
        ? items.filter((item) => item.includeInOrderRequest)
        : [];
    this.customer = customer;
    this.usedCreditPoints = usedCreditPoints;
    this.enrollmentAnswers = enrollmentAnswer;
    return this;
  }
}

export interface InitiatePaymentReqBody {
  amount?: number;
  recordRef: number;
}
