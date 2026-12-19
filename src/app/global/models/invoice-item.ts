import { Injectable } from '@angular/core';
import { Plan, PlanAdapter } from 'src/app/batch/models/plan';
import { Adapter } from '../utils/adapter';
export class Items {
  id?: number;

  basePrice?: string;

  batchId?: number;

  title!: string;

  code?: string;

  default?: boolean;

  plan?: Plan;

  itemType!: string;
}
@Injectable({
  providedIn: 'root',
})
export class InvoiceItemAdapter implements Adapter<Items> {
  adapt(data: any): Items {
    const items = new Items();
    try {
      items.id = data?.id;
      items.basePrice = data?.basePrice;
      items.batchId = data?.batchId;
      items.title = data?.title;
      items.code = data?.code;
      items.default = data?.default;
      items.plan = data?.plan
        ? new PlanAdapter().adapt(data?.plan)
        : new Plan();
      items.itemType = data?.itemType;
    } catch (e) {
      console.log(e);
    }
    return items;
  }
}
