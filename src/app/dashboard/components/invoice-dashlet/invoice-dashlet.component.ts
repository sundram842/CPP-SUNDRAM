import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { InvoiceContext } from '../../models/appointment-constant';
import { InvoiceViewallComponent } from 'src/app/invoices/components/invoice-viewall/invoice-viewall.component';

@Component({
  selector: 'app-invoice-dashlet',
  templateUrl: './invoice-dashlet.component.html',
  styleUrls: ['./invoice-dashlet.component.scss'],
})
export class InvoiceDashletComponent {
  public invoiceContext: InvoiceContext = InvoiceContext.INVOICES;

  public invoiceLength?: number;

  constructor(private dialog: MatDialog) {}

  invoicesListView(): void {
    this.dialog.open(InvoiceViewallComponent, {
      width: '550px',
      panelClass: ['custommodal', 'invoicesList', 'appoinmentList'],
    });
  }

  public getAppointmentLength(appointmentLengthFromList: number) {
    this.invoiceLength = appointmentLengthFromList;
  }
}
