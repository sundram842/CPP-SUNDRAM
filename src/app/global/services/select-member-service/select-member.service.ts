import {
  HttpClient,
  HttpHeaders,
  HttpParams,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { UserResponse } from 'src/app/dashboard/data-providers/dashboard.service';
import { UserProfileAdapter } from 'src/app/user/models/user-profile';
import { environment } from 'src/environments/environment';
import { membersList } from 'src/mock-api/members';

@Injectable({
  providedIn: 'root',
})
export class SelectMemberService {
  private apiUrl: string = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  public getMembersList(
    includedUserIds?: number[],
    excludedUserIds?: number[],
  ): Observable<UserResponse> {
    const url: string = `${this.apiUrl}users/connected-users`;
    const headers = new HttpHeaders().append('context', 'members');
    let params = new HttpParams();
    if (includedUserIds && includedUserIds.length > 0) {
      includedUserIds.forEach((user) => {
        params = params.append('include-users', user.toString());
      });
    }

    if (excludedUserIds && excludedUserIds.length > 0) {
      excludedUserIds.forEach((user) => {
        params = params.append('exclude-users', user.toString());
      });
    }
    return this.http.get(url, { observe: 'response', headers: headers }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((memberData: any) =>
              new UserProfileAdapter().adapt(memberData),
            ),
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
