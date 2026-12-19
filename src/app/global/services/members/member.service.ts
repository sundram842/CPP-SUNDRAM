import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, Subject, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { GetUserProfileData } from 'src/app/user/data-providers/student-selection.service';
import { User } from 'src/app/user/models/eligible-user';
import { UserProfileAdapter } from 'src/app/user/models/user-profile';
import { environment } from 'src/environments/environment';
import {
  Reward,
  RewardAdapter,
  SinglePointValueAdapter,
  SinglePointValue,
} from '../../models/reward-constant';
import {
  RewardTransaction,
  RewardTransactionAdapter,
} from '../../models/reward-transaction';
export interface RewardResponse {
  success: boolean;
  responseData?: Reward;
  message?: string;
}
export interface SinglePointValueResponse {
  success: boolean;
  responseData?: SinglePointValue;
  message?: string;
}
export interface RewardTransactionResponse {
  success: boolean;
  responseData?: RewardTransaction[];
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class MemberService {
  private apiUrl = environment.apiUrl;

  private updateHeaderSubject = new Subject<void>();

  public updateHeader = this.updateHeaderSubject.asObservable();

  private updateMemberListSubject = new Subject<void>();

  public updateMemberList = this.updateMemberListSubject.asObservable();

  public data = {
    userId: '123',
    creditPoints: 56,
  };

  public transactionData = [
    {
      id: 1,
      userId: 'f66eb5d6-0521-4e63-9a88-2be69438b2e0',
      credits: 10,
      value: 2,
      postTransactionUnits: 20,
      transactionType: 'credit',
      activity: 'referral',
      status: 'pending',
      notes: 'for attending dance with me saga',
      createdAt: '2023-12-29T05:33:54.044Z',
    },
    {
      id: 1,
      userId: 'f66eb5d6-0521-4e63-9a88-2be69438b2e0',
      credits: 30,
      value: 2,
      postTransactionUnits: 20,
      transactionType: 'debit',
      activity: 'admin',
      status: 'pending',
      notes: 'for attending dance with prem chandu',
      createdAt: '2023-12-29T05:33:54.044Z',
    },
    {
      id: 1,
      userId: 'f66eb5d6-0521-4e63-9a88-2be69438b2e0',
      credits: 20,
      value: 2,
      postTransactionUnits: 20,
      transactionType: 'credit',
      activity: 'referral',
      status: 'pending',
      notes: 'for attending dance with prem kammula',
      createdAt: '2023-12-29T05:33:54.044Z',
    },
  ];

  constructor(
    private http: HttpClient,
    private userProfileAdapter: UserProfileAdapter,
    private rewardAdapter: RewardAdapter,
    private rewardTransactionAdapter: RewardTransactionAdapter,
    private translate: TranslateService,
    public singlePointValueAdapter: SinglePointValueAdapter,
  ) {}

  public updateHeaderData() {
    this.updateHeaderSubject.next();
  }

  public updateMembersList() {
    this.updateMemberListSubject.next();
  }

  public getMemberDetail(
    impersonationId: string,
  ): Observable<GetUserProfileData> {
    const url: string = `${this.apiUrl}users/details`;
    const header = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    return this.http.get(url, { observe: 'response', headers: header }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            user: this.userProfileAdapter.adapt(data),
          };
        } else {
          return { success: true, data: {} };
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

  public getMemberDetailForProfile(
    impersonationId: string,
  ): Observable<GetUserProfileData> {
    const url: string = `${this.apiUrl}users/details`;
    const header = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    return this.http.get(url, { observe: 'response', headers: header }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            user: this.userProfileAdapter.adapt(data),
          };
        } else {
          return { success: true, data: {} };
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

  public updateMemberDetail(
    data: User,
    impersonationId: string,
  ): Observable<GetUserProfileData> {
    const url: string = `${this.apiUrl}users`;
    const header = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    return this.http
      .patch(url, data, { observe: 'response', headers: header })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response?.status;
          if (status === HttpStatusCode?.Ok) {
            const memberData = response?.body?.data;
            return {
              success: true,
              user: this.userProfileAdapter.adapt(memberData),
            };
          } else {
            return { success: true, data: {} };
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

  public getMemberRewards(impersonationId: string): Observable<RewardResponse> {
    const rewardHeader = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    const urlRef = `${this.apiUrl}rewards/summary`;
    return this.http
      .get(urlRef, { observe: 'response', headers: rewardHeader })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response.status;
          if (status === HttpStatusCode.Ok) {
            const data = response.body.data;
            return {
              success: true,
              responseData: this.rewardAdapter.adapt(data),
            };
          } else {
            return { success: false };
          }
        }),
        catchError((error: HttpErrorResponse) => {
          return of({
            success: false,
            message: error.error.errors[0].code,
          });
        }),
      );
  }

  public getSinglePointValue(): Observable<SinglePointValueResponse> {
    const urlRef = `${this.apiUrl}rewards/unit-per-value`;
    return this.http.get(urlRef, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response.status;
        if (status === HttpStatusCode.Ok) {
          const data = response.body.data;
          return {
            success: true,
            responseData: this.singlePointValueAdapter.adapt(data),
          };
        } else {
          return { success: false };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        return of({
          success: false,
          message: error.error.errors[0].code,
        });
      }),
    );
  }

  public getRewardTransaction(
    impersonationId: string,
  ): Observable<RewardTransactionResponse> {
    const rewardHeader = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    const urlRef = `${this.apiUrl}rewards/transactions`;
    return this.http
      .get(urlRef, { observe: 'response', headers: rewardHeader })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response.status;
          if (status === HttpStatusCode.Ok) {
            const data = response.body.data;
            return {
              success: true,
              responseData: data.map((transaction: any) =>
                this.rewardTransactionAdapter.adapt(transaction),
              ),
            };
          } else {
            return { success: false };
          }
        }),
        catchError((error: HttpErrorResponse) => {
          return of({
            success: false,
            message: error.error.errors[0].code,
          });
        }),
      );
  }
}
