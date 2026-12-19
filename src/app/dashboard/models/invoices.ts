import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';

export class Invoices {
  InvoiceDate?: Date;

  InvoiceId?: number;

  InvoiceAmount?: number;

  InvoiceStatus?: boolean;

  InvoiceQR?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AppointmentAdapter implements Adapter<Invoices> {
  adapt() {
    const invoices = new Invoices();
    try {
    } catch (e) {
      console.log(e);
      throw e;
    }
    return invoices;
  }
}
