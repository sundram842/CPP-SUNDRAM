import { Injectable } from '@angular/core';
import { Plan, PlanAdapter } from 'src/app/batch/models/plan';
import { User, UserAdapter } from 'src/app/batch/models/user';
import { Adapter } from 'src/app/global/utils/adapter';

export class CartItem {
  batchId?: number;

  title?: string;

  code?: string;

  basePrice?: number;

  finalPrice?: number;

  from?: Date;

  to?: Date;

  includeInOrderRequest?: boolean;

  plan?: Plan;

  instructor?: User;

  itemType?: string;

  default?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class CartItemAdapter implements Adapter<CartItem> {
  adapt(data: any): CartItem {
    const cartItem = new CartItem();
    try {
      cartItem.batchId = data.batchId;
      cartItem.title = data.title;
      cartItem.code = data.code;
      cartItem.basePrice = data.basePrice;
      cartItem.finalPrice = data.finalPrice;
      cartItem.from = data.from;
      cartItem.to = data.to;
      cartItem.includeInOrderRequest = data.includeInOrderRequest;
      cartItem.default = data.default;
      let plan =
        typeof data.plan === 'string' ? JSON.parse(data.plan) : data.plan;
      if (Array.isArray(plan)) {
        plan = plan[0];
      }
      cartItem.plan = data.plan ? new PlanAdapter().adapt(plan) : data.plan;
      cartItem.instructor = data.instructor
        ? new UserAdapter().adapt(data.instructor)
        : data.instructor;
      cartItem.itemType = data.itemType;
      return cartItem;
    } catch (e) {
      console.log(e);
      throw e;
    }
  }
}

export enum ItemType {
  BATCH = 'batch',
  REGISTRATION = 'registration',
}

export interface UserData {
  batchId: number;
  customer: string;
  plan: Plan;
}
