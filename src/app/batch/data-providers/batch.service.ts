import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpParams,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Batch, BatchAdapter } from '../models/batch';
import { catchError, map } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { AgeGroup, AgeGroupAdapter } from '../models/eligibility-criteria';
import { environment } from '../../../environments/environment';
import { TranslateService } from '@ngx-translate/core';
import { batchDeatils } from 'src/mock-api/batch-details';
import { ageGroups } from 'src/mock-api/age-groups';
import { batchPlans } from 'src/mock-api/batch-plans';
import { Plan, PlanAdapter } from '../models/plan';

export interface BatchListResponse {
  success: boolean;
  responseData?: Batch[];
  message?: string;
}
export interface AgeGroupResponse {
  success: boolean;
  data?: AgeGroup[];
  message?: string;
}
export interface BatchResponse {
  success: boolean;
  batch?: Batch;
  message?: string;
}

export interface BatchPlanResponse {
  success: boolean;
  plan?: Plan[];
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class BatchService {
  private apiUrl: string = environment.apiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly batchAdapter: BatchAdapter,
    private readonly ageGroupAdapter: AgeGroupAdapter,
    private readonly translate: TranslateService,
    private readonly planAdapter: PlanAdapter,
  ) {}

  public getBatchList(
    locationId?: string,
    filters?: any,
  ): Observable<BatchListResponse> {
    const url: string = `${this.apiUrl}batches`;
    const headers = new HttpHeaders().append('location-id', `${locationId}`);
    let params = new HttpParams().append('visibility', true);
    if (filters)
      Object.keys(filters).map(
        (param) => (params = params.append(param, filters[param] ?? '')),
      );
    return this.http.get(url, { observe: 'response', headers, params }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            responseData: data.map((batch: any) =>
              this.batchAdapter.adapt(batch),
            ),
          };
        } else {
          return {
            success: true,
            message: this.translate.instant('BATCH.NO_BATCHES_FOUND'),
          };
        }
      }),
      catchError(() => {
        return of({
          success: false,
          message: this.translate.instant('GLOBAL.ERROR'),
        });
      }),
    );
  }

  public getAgeGroups(): Observable<AgeGroupResponse> {
    const url: string = `${this.apiUrl}lookup/age-groups`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            ageGroups: data.map((age: any) => this.ageGroupAdapter.adapt(age)),
          };
        } else {
          return { success: true, ageGroups: [] };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            ageGroups: ageGroups.data.map((age: any) =>
              this.ageGroupAdapter.adapt(age),
            ),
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

  public getBatchDetails(batchId: number): Observable<BatchResponse> {
    const url: string = `${this.apiUrl}batches/${batchId}`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            batch: this.batchAdapter.adapt(data),
          };
        } else {
          return { success: true, batch: {} };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            batch: this.batchAdapter.adapt(batchDeatils.data),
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

  public getBatchPlans(batchId: number): Observable<BatchPlanResponse> {
    const url: string = `${this.apiUrl}batches/${batchId}/plans`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            plan: data.map((plan: any) => this.planAdapter.adapt(plan)),
          };
        } else {
          return { success: true, batch: {} };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            plan: batchPlans.data.map((plan: any) =>
              this.planAdapter.adapt(plan),
            ),
          });
        } else {
          return of({
            success: false,
            message: this.translate.instant('BATCH.ERROR_MESSAGE'),
          });
        }
      }),
    );
  }
}
