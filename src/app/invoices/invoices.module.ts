import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvoicesRoutingModule } from './invoices-routing.module';
// import { InvoiceDetailComponent } from './components/invoice-detail/invoice-detail.component';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvoicesRoutingModule, SharedModule],
})
export class InvoicesModule {}
