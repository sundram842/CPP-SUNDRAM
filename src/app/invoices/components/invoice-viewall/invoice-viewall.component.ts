import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { InvoiceContext } from 'src/app/dashboard/models/appointment-constant';
import { InvoicesListComponent } from 'src/app/global/components/invoices-list/invoices-list.component';

@Component({
  selector: 'app-invoice-viewall',
  standalone: true,
  imports: [CommonModule, InvoicesListComponent],
  templateUrl: './invoice-viewall.component.html',
  styleUrls: ['./invoice-viewall.component.scss'],
})
export class InvoiceViewallComponent {
  public invoiceContext = InvoiceContext.INVOICES_LIST;

  constructor(private dialog: MatDialog) {}
}
