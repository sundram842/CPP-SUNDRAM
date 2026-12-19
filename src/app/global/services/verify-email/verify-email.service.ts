import {
  HttpClient,
  HttpHeaders,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { DomainDetails, DomainAdapter } from '../../models/domain-detais';

export interface EmailVerifyResponse {
  success: boolean;
  message?: string;
}
export interface DomainResponse {
  success: boolean;
  responseData?: DomainDetails;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class VerifyEmailService {
  private apiUrl = environment.apiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly translate: TranslateService,
    private readonly domainDetailsAdapter: DomainAdapter,
  ) {}

  public verifyEmailToken(token: string): Observable<EmailVerifyResponse> {
    const url: string = `${this.apiUrl}auth/verify-email`;
    const emailHeader = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http
      .post(url, '', { observe: 'response', headers: emailHeader })
      .pipe(
        map((response: HttpResponse<any>) => {
          if (response.status === HttpStatusCode.Ok) {
            return response.body.data;
          } else {
            return response.body?.data ?? { success: false };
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

  public getDetailsFromDomain(domain: string): Observable<DomainResponse> {
    const url: string = `${this.apiUrl}tenants/domain/${domain}`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode.Ok) {
          const data = response.body?.data;
          return {
            success: true,
            responseData: this.domainDetailsAdapter.adapt(data),
          };
        } else {
          return { success: false };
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
}
