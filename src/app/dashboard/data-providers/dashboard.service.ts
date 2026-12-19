import {
  HttpClient,
  HttpHeaders,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User } from 'src/app/user/models/eligible-user';
import { UserProfileAdapter } from 'src/app/user/models/user-profile';

import { environment } from 'src/environments/environment';
import { membersList } from 'src/mock-api/members';
import { AppointmentSummary } from '../models/appointment';

export interface UserResponse {
  success: boolean;
  data?: User[];
  message?: string;
}
export interface AppointmentResponse {
  success: boolean;
  data?: AppointmentSummary[];
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl: string = environment.apiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly translate: TranslateService,
  ) {}

  public getMembersList(): Observable<UserResponse> {
    const url: string = `${this.apiUrl}users/connected-users`;
    const headers = new HttpHeaders().append('context', 'members');
    return this.http.get(url, { observe: 'response', headers: headers }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((item: any) => new UserProfileAdapter().adapt(item)),
          };
          // return { success: true, responseData: data.map((batch: any) => this.batchAdapter.adapt(batch)), };
        } else {
          return { success: true, data: [] };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: membersList.data.map((data: any) =>
              new UserProfileAdapter().adapt(data),
            ),
          });
        } else {
          return of({ success: false, data: [] });
        }
      }),
    );
  }

  public getMembersListForProfile(): Observable<UserResponse> {
    const url: string = `${this.apiUrl}users/connected-users`;
    const headers = new HttpHeaders().append('context', 'members');
    return this.http.get(url, { observe: 'response', headers: headers }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((item: any) => new UserProfileAdapter().adapt(item)),
          };
          // return { success: true, responseData: data.map((batch: any) => this.batchAdapter.adapt(batch)), };
        } else {
          return { success: true, data: [] };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: membersList.data.map((data: any) =>
              new UserProfileAdapter().adapt(data),
            ),
          });
        } else {
          return of({ success: false, data: [] });
        }
      }),
    );
  }
}
