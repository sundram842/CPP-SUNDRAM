import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';

export class Discount {
  source?: string;

  discount?: number;

  level?: string;
}

@Injectable({
  providedIn: 'root',
})
export class DiscountAdapter implements Adapter<Discount> {
  adapt(data: any): Discount {
    const discount = new Discount();
    try {
      discount.source = data.discountSource;
      discount.discount = data.disount;
      discount.level = data.discountLevel;
    } catch (e) {
      console.log(e);
    }
    return discount;
  }
}
export class Tax {
  title?: string;

  rateType?: string;

  rate?: number;
}

@Injectable({
  providedIn: 'root',
})
export class TaxAdapter implements Adapter<Tax> {
  adapt(data: any): Tax {
    const tax = new Tax();
    try {
      tax.title = data.title;
      tax.rateType = data.rateType;
      tax.rate = data.rate;
    } catch (e) {
      console.log(e);
    }
    return tax;
  }
}
export class PriceBreakup {
  subTotal?: number;

  discountAmount?: number;

  taxAmount?: number;

  discounts?: Discount[];

  tax?: Tax;

  totalPrice?: number;

  rewardCredits?: number;

  usedRewardPoints?: number;
}

@Injectable({
  providedIn: 'root',
})
export class PriceBreakupAdapter implements Adapter<PriceBreakup> {
  adapt(data: any): PriceBreakup {
    const priceBreakUp = new PriceBreakup();
    try {
      priceBreakUp.subTotal = data.subTotal;
      priceBreakUp.discountAmount = data.discountAmount;
      priceBreakUp.taxAmount = data.taxAmount;
      priceBreakUp.discounts =
        data.discounts && data.discounts.length
          ? data.discounts.map((discount: any) =>
              new DiscountAdapter().adapt(discount),
            )
          : [];
      priceBreakUp.tax = data.tax
        ? new TaxAdapter().adapt(data.tax)
        : undefined;
      priceBreakUp.totalPrice = data.totalPrice;
      priceBreakUp.rewardCredits = data.rewardCredits;
      priceBreakUp.usedRewardPoints = data.usedRewardPoints;
    } catch (e) {
      console.log(e);
    }
    return priceBreakUp;
  }
}
