import { HttpClient, HttpResponse, HttpStatusCode } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface SettingResponse {
  success: boolean;
  status?: boolean;
}
@Injectable({
  providedIn: 'root',
})
export class SettingService {
  private apiUrl: string = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  getSettingDetails(setting: string): Observable<SettingResponse> {
    const url = `${this.apiUrl}tenants/${setting}`;

    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          return {
            success: true,
            status: response?.body?.data?.status,
          };
        } else {
          return {
            success: false,
          };
        }
      }),
      catchError(() => {
        return of({
          success: false,
        });
      }),
    );
  }
}
