import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpParams,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {
  AppointmentDetail,
  AppointmentDetailAdapter,
  AppointmentSummary,
  AppointmentSummaryAdapter,
} from 'src/app/dashboard/models/appointment';
import { environment } from 'src/environments/environment';
import { appointment } from 'src/mock-api/appointment';
import { appointmentDetail } from 'src/mock-api/appointment-detail';

export interface AppointmentSummaryResponse {
  success: boolean;
  data?: AppointmentSummary[];
  message?: string;
}

export interface AppointmentDetailResponse {
  success: boolean;
  data?: AppointmentDetail;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  private apiUrl: string = environment.apiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly appointmentDetailAdapter: AppointmentDetailAdapter,
  ) {}

  public getAppointment(limit: number): Observable<AppointmentSummaryResponse> {
    let params = new HttpParams();
    if (limit !== null && limit !== undefined) {
      params = params.set('limit', limit);
    }
    const url: string = `${this.apiUrl}classes/upcoming/connected-users`;
    return this.http.get(url, { observe: 'response', params: params }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((appointmentData: any) =>
              new AppointmentSummaryAdapter().adapt(appointmentData),
            ),
          };
          // return { success: true, responseData: data.map((batch: any) => this.batchAdapter.adapt(batch)), };
        } else {
          return { success: true, data: [] };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: appointment.data.map((data: any) =>
              new AppointmentSummaryAdapter().adapt(data),
            ),
          });
        } else {
          return of({ success: false, message: error?.error?.errors[0]?.code });
        }
      }),
    );
  }

  public getAppointmentsForViewAll(): Observable<AppointmentSummaryResponse> {
    const url: string = `${this.apiUrl}classes/upcoming/connected-users`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((appointmentData: any) =>
              new AppointmentSummaryAdapter().adapt(appointmentData),
            ),
          };
          // return { success: true, responseData: data.map((batch: any) => this.batchAdapter.adapt(batch)), };
        } else {
          return { success: true, data: [] };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: appointment.data.map((data: any) =>
              new AppointmentSummaryAdapter().adapt(data),
            ),
          });
        } else {
          return of({ success: false, message: error?.error?.errors[0]?.code });
        }
      }),
    );
  }

  public getAppointmentsForMember(
    impersonationId: string,
  ): Observable<AppointmentSummaryResponse> {
    const header = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    const url: string = `${this.apiUrl}classes/upcoming`;
    return this.http.get(url, { observe: 'response', headers: header }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((appointmentData: any) =>
              new AppointmentSummaryAdapter().adapt(appointmentData),
            ),
          };
        } else {
          return { success: true, data: [] };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: appointment.data.map((data: any) =>
              new AppointmentSummaryAdapter().adapt(data),
            ),
          });
        } else {
          return of({ success: false, message: error?.error?.errors[0]?.code });
        }
      }),
    );
  }

  public getAppointmentDetail(
    id: number,
    impersonationId: string,
  ): Observable<AppointmentDetailResponse> {
    const header = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    const url: string = `${this.apiUrl}classes/${id}`;
    // const url: string = `${this.apiUrl}classes/80`;
    return this.http.get(url, { observe: 'response', headers: header }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: this.appointmentDetailAdapter.adapt(data),
          };
          // return { success: true, responseData: data.map((batch: any) => this.batchAdapter.adapt(batch)), };
        } else {
          return { success: true };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: this.appointmentDetailAdapter.adapt(appointmentDetail.data),
          });
        } else {
          return of({ success: false, message: error?.error?.errors[0]?.code });
        }
      }),
    );
  }
}
