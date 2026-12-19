import { Injectable } from '@angular/core';
import { Adapter } from '../utils/adapter';
import { TranslateService } from '@ngx-translate/core';
import { PaymentStatus } from 'src/app/cart/models/order';

export class PaymentDetails {
  status?: string;
}
@Injectable({
  providedIn: 'root',
})
export class PaymentDetailsAdapter implements Adapter<PaymentDetails> {
  constructor(private translate: TranslateService) {}

  adapt(data: any): any {
    const paymentDetails = new PaymentDetails();
    try {
      const status = data?.status;
      paymentDetails.status =
        status === PaymentStatus.SUCCEEDED
          ? this.translate.instant('INVOICE.PAYMENT_SUCCESSFUL')
          : status;
    } catch (e) {
      console.log(e);
    }
    return paymentDetails;
  }
}
