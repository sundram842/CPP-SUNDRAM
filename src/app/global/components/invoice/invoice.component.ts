import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import {
  Invoice,
  InvoiceContext,
  Items,
} from 'src/app/dashboard/models/appointment-constant';
import { MatDialog } from '@angular/material/dialog';
import { InvoiceDetailComponent } from '../invoice-detail/invoice-detail.component';
import { TranslateModule } from '@ngx-translate/core';
import { InvoiceSummary } from '../../models/invoice-summary';
import { SharedModule } from 'src/app/shared/shared.module';
export interface InvoiceGroup {
  key: string;
  value: InvoiceSummary[];
}

@Component({
  selector: 'app-invoice',
  standalone: true,
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.scss'],
  imports: [CommonModule, MatIconModule, TranslateModule, SharedModule],
})
export class InvoiceComponent {
  @Input({ required: true }) invoiceData!: InvoiceSummary;

  @Input({ required: true }) invoiceContext!: string;

  public invoiceSortData?: InvoiceSummary[];

  public invoice = Invoice;

  public context = InvoiceContext;

  public registrationItemsLength!: number;

  constructor(private dialog: MatDialog) {}

  ngOnInit() {
    this.registrationItemLength();
  }

  public registrationItemLength() {
    const registrationItems = this.invoiceData?.items?.filter(
      (item) => item.itemType === Items.REGISTRATION,
    );
    if (registrationItems?.length) {
      this.registrationItemsLength = registrationItems?.length;
    }
  }

  public invoiceDetails(id?: string): void {
    this.dialog.open(InvoiceDetailComponent, {
      width: '550px',
      panelClass: ['custommodal', 'tabsmodal', 'invoiceDetailsmodal'],
      data: id,
      disableClose: true,
    });
  }
}
