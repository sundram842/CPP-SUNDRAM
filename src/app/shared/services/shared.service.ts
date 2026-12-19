import {
  HttpResponse,
  HttpStatusCode,
  HttpClient,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, Subject, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import {
  GenericArrayResponse,
  LookupAdapter,
  LookupData,
  MembersList,
  StateAdapter,
} from 'src/app/global/models/global-constants';
import { environment } from 'src/environments/environment';
import { ageGroups, states } from 'src/mock-api/age-groups';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  private sidenavSubject = new Subject<boolean>();

  sidenavState$ = this.sidenavSubject.asObservable();

  apiUrl: string;

  constructor(
    private lookupAdapter: LookupAdapter,
    private stateAdapter: StateAdapter,
    private membersList: MembersList,
    private http: HttpClient,
    private translate: TranslateService,
  ) {
    this.apiUrl = environment.apiUrl;
  }

  openSidenav() {
    this.sidenavSubject.next(true);
  }

  closeSidenav() {
    this.sidenavSubject.next(false);
  }

  getStates(): Observable<GenericArrayResponse<LookupData>> {
    const url: string = `${this.apiUrl}lookup/states`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((e: any) => this.stateAdapter.adapt(e)),
          };
        } else {
          return { success: true, data: [] };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: states.data.map((age: any) => this.lookupAdapter.adapt(age)),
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

  public getMembersList(): Observable<GenericArrayResponse<LookupData>> {
    const url: string = `${this.apiUrl}users/connected-users`;
    const headers = new HttpHeaders().append('context', 'members');

    let params = new HttpParams();
    const selectedCustomer = localStorage.getItem('customer');
    if (selectedCustomer) {
      params = params.append('excludeUsers', selectedCustomer);
    }
    return this.http
      .get(url, { observe: 'response', params, headers: headers })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response?.status;
          if (status === HttpStatusCode?.Ok) {
            const data = response?.body?.data;
            return {
              success: true,
              data: data.map((memeberData: any) =>
                this.membersList.adapt(memeberData),
              ),
            };
            // return { success: true, responseData: data.map((batch: any) => this.batchAdapter.adapt(batch)), };
          } else {
            return { success: true, data: [] };
          }
        }),
        catchError(() => {
          {
            return of({ success: false, data: [] });
          }
        }),
      );
  }

  getAgeGroups(): Observable<GenericArrayResponse<LookupData>> {
    const url: string = `${this.apiUrl}lookup/age-groups`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data.map((age: any) => this.lookupAdapter.adapt(age)),
          };
        } else {
          return { success: true, data: [] };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            data: ageGroups.data.map((age: any) =>
              this.lookupAdapter.adapt(age),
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
}
