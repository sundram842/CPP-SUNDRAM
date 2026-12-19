import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../shared/shared.module';
import { InvoiceComponent } from 'src/app/global/components/invoice/invoice.component';
import { InvoiceViewallComponent } from '../invoice-viewall/invoice-viewall.component';
import { InvoicesListComponent } from 'src/app/global/components/invoices-list/invoices-list.component';

@NgModule({
  declarations: [
    InvoiceViewallComponent,
    //InvoiceComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    InvoiceComponent,
    InvoicesListComponent,
  ],
})
export class InvoicesSharedModule {}
