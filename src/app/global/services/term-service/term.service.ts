import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Term, TermAdapter } from '../../models/term';

export interface TermResponse {
  success: boolean;
  data?: Term;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class TermService {
  private url: string = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private termAdapter: TermAdapter,
  ) {}

  public getTerms(termContext: string): Observable<TermResponse> {
    const url = `${this.url}tenants/policies`;
    const headers = new HttpHeaders().set('context', termContext);
    return this.http.get(url, { observe: 'response', headers: headers }).pipe(
      map((response: HttpResponse<any>) => {
        return {
          success: true,
          data: this.termAdapter.adapt(response?.body?.data),
        };
      }),
      catchError((error: HttpErrorResponse) => {
        return of({ success: false, message: error?.error?.errors[0]?.code });
      }),
    );
  }
}
