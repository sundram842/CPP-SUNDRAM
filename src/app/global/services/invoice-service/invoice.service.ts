import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { catchError, map } from 'rxjs/operators';
import {
  InvoiceSummary,
  InvoiceSummaryAdapter,
} from '../../models/invoice-summary';
import { TranslateService } from '@ngx-translate/core';
import {
  InvoiceDetails,
  InvoiceDetailsAdapter,
} from '../../models/invoice-details';
import {
  EnrollmentAnswersData,
  EnrollmentQuestionsData,
  InvoiceDetail,
} from 'src/mock-api/invoice-details';
import { InvoiceSummarys } from 'src/mock-api/invoice-summary';
import {
  EnrollmentAnswers,
  EnrollmentAnswersAdapter,
} from '../../models/enrollment-answers';
export interface InvoiceResponse {
  success: boolean;
  responseData?: InvoiceSummary[];
  message?: string;
}
export interface InvoiceDetailsResponse {
  success: boolean;
  responseData?: InvoiceDetails;
  message?: string;
}
export interface EnrollmentAnswersResponse {
  success: boolean;
  responseData?: EnrollmentAnswers;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class InvoiceService {
  private apiUrl: string = environment.apiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly invoiceSummaryAdapter: InvoiceSummaryAdapter,
    private readonly enrollmentAnswersAdapter: EnrollmentAnswersAdapter,
    private readonly translate: TranslateService,
    private readonly invoiceDetailsAdapter: InvoiceDetailsAdapter,
  ) {}

  public getInvoiceList(limit: number): Observable<InvoiceResponse> {
    let params = new HttpParams();
    if (limit !== null && limit !== undefined) {
      params = params.set('limit', limit);
    }
    const url = `${this.apiUrl}orders/connected-users`;
    return this.http.get(url, { observe: 'response', params: params }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data: any[] = response.body?.data;
          return {
            success: true,
            responseData: data.map((item) => {
              return this.invoiceSummaryAdapter.adapt(item);
            }),
          };
        } else {
          return { success: true, responseData: [] };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            responseData: InvoiceSummarys.data.map((data: any) => {
              return this.invoiceSummaryAdapter.adapt(data);
            }),
          });
        } else {
          return of({
            success: false,
            message: this.translate.instant('GLOBAL.ERROR'),
          });
        }
      }),
    );
  }

  public getInvoiceSummary(): Observable<InvoiceResponse> {
    const url = `${this.apiUrl}orders/connected-users`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data: any[] = response.body?.data;
          return {
            success: true,
            responseData: data.map((item) => {
              return this.invoiceSummaryAdapter.adapt(item);
            }),
          };
        } else {
          return { success: true, responseData: [] };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            responseData: InvoiceSummarys.data.map((data: any) => {
              return this.invoiceSummaryAdapter.adapt(data);
            }),
          });
        } else {
          return of({
            success: false,
            message: this.translate.instant('GLOBAL.ERROR'),
          });
        }
      }),
    );
  }

  public getInvoiceDetails(id: string): Observable<InvoiceDetailsResponse> {
    const url = `${this.apiUrl}orders/${id}`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response.body?.data;
          return {
            success: true,
            responseData: this.invoiceDetailsAdapter.adapt(data),
          };
        } else {
          return { success: true };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            responseData: this.invoiceDetailsAdapter.adapt(InvoiceDetail.data),
          });
        } else {
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
          });
        }
      }),
    );
  }

  public getEnrollmentAnswers(id: string): Observable<any> {
    const url = `${this.apiUrl}orders/${id}/enrollment-answers`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response.body?.data;
          return {
            success: true,
            responseData: data,
          };
        } else {
          return { success: true };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            responseData: this.enrollmentAnswersAdapter.adapt(
              EnrollmentAnswersData.data,
            ),
          });
        } else {
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
          });
        }
      }),
    );
  }

  public getEnrollmentQuestions(id: string): Observable<any> {
    const url = `${this.apiUrl}orders/${id}/enrollment-questions`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response.body?.data;
          return {
            success: true,
            responseData: data,
          };
        } else {
          return { success: true };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            responseData: EnrollmentQuestionsData.data,
          });
        } else {
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
          });
        }
      }),
    );
  }
}
