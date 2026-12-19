import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvoiceComponent } from '../invoice/invoice.component';
import { MaterialModule } from 'src/app/shared/material/material.module';
import {
  InvoiceService,
  InvoiceResponse,
} from '../../services/invoice-service/invoice.service';
import { InvoiceSummary } from '../../models/invoice-summary';
import { InvoiceContext } from 'src/app/dashboard/models/appointment-constant';
import { Subscription } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from 'src/environments/environment';
export interface GroupInvoiceSummary {
  [date: string]: InvoiceSummary[];
}
@Component({
  selector: 'app-invoices-list',
  standalone: true,
  imports: [CommonModule, InvoiceComponent, MaterialModule, SharedModule],
  templateUrl: './invoices-list.component.html',
  styleUrls: ['./invoices-list.component.scss'],
})
export class InvoicesListComponent {
  public title?: string;

  public invoiceSummary?: InvoiceSummary[];

  public invoiceAllList?: InvoiceSummary[];

  @Input({ required: true }) invoiceContext!: InvoiceContext;

  @Output() sendInvoiceLength = new EventEmitter<number>();

  public showSummaryError: boolean = false;

  public summaryErrorMessage?: string;

  public invoiceLoader?: boolean;

  public groupedData?: GroupInvoiceSummary;

  public Context = InvoiceContext;

  public invoiceLength?: number;

  public invoicesLimit: number = environment.limit;

  private invoiceSummarySub!: Subscription;

  constructor(
    private readonly invoiceService: InvoiceService,
    private readonly translate: TranslateService,
    private readonly snackBar: MatSnackBar,
  ) {}

  public ngOnInit() {
    if (this.invoiceContext === InvoiceContext.INVOICES) {
      this.getInvoiceSummary();
    }

    if (this.invoiceContext === InvoiceContext.INVOICES_LIST) {
      this.title = this.translate.instant('DASHBOARD.ENROLLMENT');
      this.getInvoiceList();
    }
  }

  public getInvoiceSummary() {
    this.invoiceLoader = true;
    this.invoiceSummarySub = this.invoiceService
      .getInvoiceList(this.invoicesLimit)
      .subscribe({
        next: (res: InvoiceResponse) => {
          if (res?.success) {
            this.invoiceSummary = res?.responseData;
            this.invoiceLength = this.invoiceSummary?.length;
            if (this.invoiceLength) {
              this.sendInvoiceLengthToDashlet(this.invoiceLength);
            }

            this.groupInvoiceSummary();
          } else {
            this.showSummaryError = true;
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
          this.invoiceLoader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private getInvoiceList() {
    this.invoiceLoader = true;
    this.invoiceSummarySub = this.invoiceService.getInvoiceSummary().subscribe({
      next: (res: InvoiceResponse) => {
        if (res?.success) {
          this.invoiceAllList = res?.responseData;
          this.groupInvoiceSummary();
        } else {
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
        }
        this.invoiceLoader = false;
      },
      error(err) {
        console.log(err);
      },
    });
  }

  private sendInvoiceLengthToDashlet(appointmentLength: number) {
    this.sendInvoiceLength.emit(appointmentLength);
  }

  private groupInvoiceSummary() {
    this.groupedData = this.invoiceAllList?.reduce((result, currentObject) => {
      const date = currentObject?.paidOn;
      if (date) {
        const yearMonthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
        if (date) {
          if (!result[yearMonthKey]) {
            result[yearMonthKey] = [];
          }
          result[yearMonthKey].push(currentObject);
        }
      }
      return result;
    }, {} as GroupInvoiceSummary);
  }

  public ngOnDestroy() {
    if (this.invoiceSummarySub) {
      this.invoiceSummarySub.unsubscribe();
    }
  }
}
