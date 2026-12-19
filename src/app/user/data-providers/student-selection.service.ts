import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpParams,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { User, EligibleUserAdapter } from '../models/eligible-user';
import { Observable, Subject, of } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { UserProfileAdapter } from '../models/user-profile';
import { studentSelection } from 'src/mock-api/student-selection';
import {
  LoginResponse,
  LoginResponseAdapter,
} from 'src/app/login/models/logindetails';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import {
  addMemberQuestion,
  completeOnboardingSurveyJson,
  enrollStudentJson,
  newStudentJson,
} from 'src/app/global/constants/sampleJson';
import { GenericResponse } from 'src/app/global/models/global-constants';
import { EnrollDetail, MemberDetail } from '../models/add-member';
import { Slot, BatchClassAdapter } from '../models/batch-class';
import { Onboarding } from 'src/app/global/models/onboarding';
import { SlotAdapter, SlotDetails } from '../models/slot-details';
import { TrailPostBody } from '../models/slot-date-details';
import {
  TrialConfirmation,
  TrialConfirmationAdapter,
} from '../models/trial-confirmation';
export interface GetEligibleUsersData {
  success: boolean;
  user?: User[];
  message?: string;
}
export interface GetUserProfileData {
  success: boolean;
  user?: User;
  message?: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  passwordResponse?: LoginResponse;
  message?: string;
}
export interface MamberResponse {
  success: boolean;
  id?: string;
  message?: string;
}
export interface GetSlots {
  success: boolean;
  slots?: Slot[];
}
export interface PostAddressResponse {
  success: boolean;
  message?: string;
}
export interface VerifyEmailResponse {
  success: boolean;
  message?: string;
  token?: string;
}
export interface CreateTrailOrderResponse {
  success: boolean;
  orderId?: string;
  orderReference?: string;
}

export interface SlotTimings {
  success: boolean;
  trailDetails?: SlotDetails;
  message?: string;
}
export interface EnrollAnswers {
  success: boolean;
  responseData?: any;
  message?: string;
}
export interface GetSlotDetailResponse {
  success: boolean;
  user?: TrialConfirmation;
  message?: string;
}
export interface EnrollAnswersResponse {
  success: boolean;
  responseData?: any;
}
@Injectable({
  providedIn: 'root',
})
export class StudentSelectionService {
  private apiUrl: string = environment.apiUrl;

  private clientId = environment.clientId;

  private dialogClosedSubject = new Subject<void>();

  public dialogClosed = this.dialogClosedSubject.asObservable();

  constructor(
    private readonly http: HttpClient,
    private eligibleUserAdapter: EligibleUserAdapter,
    private batchClassAdapter: BatchClassAdapter,

    private userProfileAdapter: UserProfileAdapter,
    private translate: TranslateService,
    private sessionService: SessionService,
    private slotAdapter: SlotAdapter,
    private trialConfirmationAdapter: TrialConfirmationAdapter,
  ) {}

  public getEligibleUsers(
    id: number,
    planId: string,
    context: string,
    includedUserIds?: number[],
    excludedUserIds?: number[],
  ): Observable<GetEligibleUsersData> {
    const url = `${this.apiUrl}users/connected-users`;
    // const userHeader = new HttpHeaders({
    //   context: 'batch_enrollment',
    //   batchId: id,
    // });
    const userHeader = new HttpHeaders()
      .append('context', context)
      .append('batch-id', `${id}`)
      .append('plan-id', planId);
    let params = new HttpParams();
    if (includedUserIds && includedUserIds.length > 0) {
      includedUserIds.forEach((user) => {
        params = params.append('includeUsers', user.toString());
      });
    }

    if (excludedUserIds && excludedUserIds.length > 0) {
      excludedUserIds.forEach((user) => {
        params = params.append('excludeUsers', user.toString());
      });
    }
    return this.http
      .get(url, { observe: 'response', headers: userHeader, params: params })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response?.status;
          if (status === HttpStatusCode?.Ok) {
            const data = response?.body?.data;
            return {
              success: true,
              user: data.map((user: any) =>
                this.eligibleUserAdapter.adapt(user),
              ),
            };
          } else {
            return { success: false, user: [] };
          }
        }),
        catchError(() => {
          if (environment.useMockApi) {
            return of({
              success: true,
              user: studentSelection.data.map((user: any) =>
                this.eligibleUserAdapter.adapt(user),
              ),
            });
          } else {
            return of({
              success: false,
              message: this.translate.instant('GLOBAL?.ERROR'),
            });
          }
        }),
      );
  }

  public getSlotDetail(id: number): Observable<GetSlotDetailResponse> {
    const url = `${this.apiUrl}batches/${id}/batch-student `;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            user: this.trialConfirmationAdapter.adapt(data),
          };
        } else {
          return {
            success: false,
          };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        return of({
          success: false,
          message: error?.error?.errors[0]?.code,
        });
      }),
    );
  }

  public getUserProfile(
    impersonationId: string = '',
  ): Observable<GetUserProfileData> {
    const url = `${this.apiUrl}users/details`;
    let headers = new HttpHeaders();
    if (impersonationId) {
      headers = headers.set('impersonation-id', impersonationId);
    }
    return this.http.get(url, { observe: 'response', headers: headers }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            user: this.userProfileAdapter.adapt(data),
          };
        } else {
          return {
            success: false,
            message: this.translate.instant('BATCH.NO_USER_DETAILS'),
          };
        }
      }),
      catchError(() => {
        // if (environment.useMockApi) {
        //   return of({ success: true, user: userData });
        // } else {
        return of({
          success: false,
          message: this.translate.instant('GLOBAL.ERROR'),
        });
        // }
      }),
    );
  }

  public changePassword(
    oldPassword: string,
    newPassword: string,
  ): Observable<ChangePasswordResponse> {
    const password = { oldPassword: oldPassword, newPassword: newPassword };
    const url = `${this.apiUrl}auth/change-password`;
    return this.http.post(url, password, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            passwordResponse: new LoginResponseAdapter().adapt(data),
            message: this.translate.instant('CHANGE_PASSWORD.PASSWORD_UPDATED'),
          };
        } else {
          return { success: false };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({ success: true });
        } else {
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
          });
        }
      }),
    );
  }

  public joinWaitlist(
    batchId: string,
    impersonationId: string,
  ): Observable<GetUserProfileData> {
    const url = `${this.apiUrl}batches/${batchId}/waitlist`;
    const headers = new HttpHeaders().append(
      'impersonation-id',
      impersonationId,
    );
    // .append('client-id', this.clientId);

    return this.http
      .post(url, {}, { observe: 'response', headers: headers })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response?.status;
          if (status === HttpStatusCode?.Ok) {
            return {
              success: true,
            };
          } else {
            return {
              success: false,
            };
          }
        }),
        catchError((error: HttpErrorResponse) => {
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
          });
        }),
      );
  }

  public getMemberReferral(id: string): Observable<GetUserProfileData> {
    const memeberHeader = new HttpHeaders({
      'impersonation-id': id,
    });
    const url: string = `${this.apiUrl}users/details`;
    return this.http
      .get(url, { observe: 'response', headers: memeberHeader })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response?.status;
          if (status === HttpStatusCode?.Ok) {
            const data = response?.body?.data;
            return {
              success: true,
              user: this.userProfileAdapter.adapt(data),
            };
          } else {
            return {
              success: false,
              message: this.translate.instant('BATCH.NO_USER_DETAILS'),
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

  public getAddMemberQuestions(): Observable<any> {
    return of({ success: true, data: newStudentJson });
    const url: string = `${this.apiUrl}public/onboarding/questions`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data,
            //batch: this.batchAdapter.adapt(data),
          };
        } else {
          return { success: true, batch: {} };
        }
      }),
      catchError(() => {
        // if (environment.useMockApi) {
        return of({
          success: true,
          data: {
            pages: [
              {
                name: 'page1',
                elements: [
                  {
                    type: 'address',
                    name: 'question2',
                    title: 'Address',
                  },
                  {
                    type: 'set_password',
                    name: 'question2',
                    title: 'Set Password',
                  },
                  {
                    type: 'dropdown',
                    placeholder: 'Select a country...',
                    choicesByUrl: {
                      url: 'https://surveyjs.io/api/CountriesExample',
                    },
                  },
                ],
              },
            ],
          },
        });
        // } else {
        //   return of({
        //     success: false,
        //     message: this.translate.instant('BATCH.ERROR_MESSAGE'),
        //   });
        // }
      }),
    );
  }

  public questionWithoutReference(): Observable<any> {
    return of({ success: true, data: addMemberQuestion });
    const url: string = `${this.apiUrl}public/onboarding/questions`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data,
            //batch: this.batchAdapter.adapt(data),
          };
        } else {
          return { success: true, batch: {} };
        }
      }),
      catchError(() => {
        // if (environment.useMockApi) {
        return of({
          success: true,
          data: {
            pages: [
              {
                name: 'page1',
                elements: [
                  {
                    type: 'address',
                    name: 'question2',
                    title: 'Address',
                  },
                  {
                    type: 'set_password',
                    name: 'question2',
                    title: 'Set Password',
                  },
                  {
                    type: 'dropdown',
                    placeholder: 'Select a country...',
                    choicesByUrl: {
                      url: 'https://surveyjs.io/api/CountriesExample',
                    },
                  },
                ],
              },
            ],
          },
        });
        // } else {
        //   return of({
        //     success: false,
        //     message: this.translate.instant('BATCH.ERROR_MESSAGE'),
        //   });
        // }
      }),
    );
  }

  public checkReferralCode(
    referralCode: string,
  ): Observable<GenericResponse<undefined>> {
    const url = `${this.apiUrl}users/check-referral-code`;
    return this.http.post(url, { referralCode }, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        return {
          success: response?.body?.data?.success,
        };
      }),
      catchError((errorResponse: HttpErrorResponse) => {
        return of({
          success: false,
          message: this.translate.instant(
            `ONBOARDING.${errorResponse.error?.errors[0]?.code}`,
          ),
        });
      }),
    );
  }

  public triggerDialogClosed() {
    this.dialogClosedSubject.next();
  }

  public addMember(memberDetail: MemberDetail): Observable<MamberResponse> {
    const url = `${this.apiUrl}users/connected-user`;
    return this.http.post(url, memberDetail, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          return response.body.data;
        } else {
          return response.body.data;
        }
      }),
      catchError((error: HttpErrorResponse) => {
        return of({
          success: false,
          message: error?.error?.errors[0]?.code,
        });
      }),
    );
  }

  public getCompleteOnboardingQuestions() {
    const url: string = `${this.apiUrl}onboarding/questions`;
    //TODO: Need to fix the issue in backend and revert this hardcoded json
    return of({ success: true, data: completeOnboardingSurveyJson });
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data,
            //batch: this.batchAdapter.adapt(data),
          };
        } else {
          return { success: true, batch: {} };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({ success: true, data: completeOnboardingSurveyJson });
        } else {
          return of({
            success: false,
            // message: this.translate.instant('BATCH.ERROR_MESSAGE'),
            message: error?.error?.errors[0]?.code,
          });
        }
      }),
    );
  }

  public getEnrollmentAnswers(
    studentId: string,
  ): Observable<EnrollAnswersResponse> {
    const url = `${this.apiUrl}users/previous-enrollment-answers/${studentId}`;

    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode.Ok) {
          const enrollmentAnswers = response?.body?.data;
          return {
            success: true,
            responseData: enrollmentAnswers,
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

  public getEnrollstudentQuestions(): Observable<any> {
    return of({ success: true, data: enrollStudentJson });
    const url: string = `${this.apiUrl}public/onboarding/questions`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            data: data,
            //batch: this.batchAdapter.adapt(data),
          };
        } else {
          return { success: true, batch: {} };
        }
      }),
      catchError(() => {
        // if (environment.useMockApi) {
        return of({
          success: true,
          data: {
            pages: [
              {
                name: 'page1',
                elements: [
                  {
                    type: 'address',
                    name: 'question2',
                    title: 'Address',
                  },
                  {
                    type: 'set_password',
                    name: 'question2',
                    title: 'Set Password',
                  },
                  {
                    type: 'dropdown',
                    placeholder: 'Select a country...',
                    choicesByUrl: {
                      url: 'https://surveyjs.io/api/CountriesExample',
                    },
                  },
                ],
              },
            ],
          },
        });
        // } else {
        //   return of({
        //     success: false,
        //     message: this.translate.instant('BATCH.ERROR_MESSAGE'),
        //   });
        // }
      }),
    );
  }

  public getBatchSlots(batchId: number): Observable<GetSlots> {
    const url = `${this.apiUrl}batches/${batchId}/classes`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            slots: data.map((slot: any) => this.batchClassAdapter.adapt(slot)),
          };
        } else {
          return { success: false, slots: [] };
        }
      }),
      catchError(() => {
        return of({
          success: false,
          message: this.translate.instant('GLOBAL?.ERROR'),
        });
      }),
    );
  }

  public getBatchTrialSlots(batchId: number): Observable<GetSlots> {
    const url = `${this.apiUrl}batches/${batchId}/trial-classes`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const data = response?.body?.data;
          return {
            success: true,
            slots: data.map((slot: any) => this.batchClassAdapter.adapt(slot)),
          };
        } else {
          return { success: false, slots: [] };
        }
      }),
      catchError(() => {
        return of({
          success: false,
          message: this.translate.instant('GLOBAL?.ERROR'),
        });
      }),
    );
  }

  // public trialSoltDetails(batchId: number): Observable<slotTimings> {
  //   const url = `${this.apiUrl}batches/${batchId}/trial`;
  //   return this.http.get(url, { observe: 'response' }).pipe(
  //     map((response: HttpResponse<any>) => {
  //       const status = response?.status;
  //       if (status === HttpStatusCode.Ok) {
  //         const data = response?.body?.data;
  //         return {
  //           success: true,
  //           trailDetails: this.slotAdapter.adapt(data),
  //         };
  //       } else {
  //         return {
  //           success: false,
  //         };
  //       }
  //     }),
  //     catchError((error: HttpErrorResponse) => {
  //       return of({
  //         success: false,
  //         message: this.translate.instant('GLOBAL?.ERROR'),
  //       });
  //     })
  //   );
  // }
  public postTrialAnswers(
    batchId: number,
    postBody: TrailPostBody,
    impersonationId: string,
  ): Observable<EnrollAnswers> {
    const api = `${this.apiUrl}batches/${batchId}/trial`;
    const header = new HttpHeaders({
      'impersonation-id': impersonationId,
    });
    return this.http
      .post(api, postBody, { observe: 'response', headers: header })
      .pipe(
        map((response: HttpResponse<any>) => {
          if (response.status === HttpStatusCode.Ok) {
            const data = response?.body?.data;
            return {
              success: true,
              responseData: data,
            };
          } else {
            return {
              success: false,
            };
          }
        }),
        catchError((error: HttpErrorResponse) => {
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
          });
        }),
      );
  }

  public postAddress(
    postBody: Onboarding,
    memberId: string,
  ): Observable<PostAddressResponse> {
    const urlRef = `${this.apiUrl}onboarding/answers`;
    const header = new HttpHeaders({
      'impersonation-id': memberId,
    });
    return this.http
      .post(urlRef, postBody, { observe: 'response', headers: header })
      .pipe(
        map((response: HttpResponse<any>) => {
          if (response.status === HttpStatusCode.Ok) {
            return { success: true };
          } else {
            return { success: false };
          }
        }),
        catchError((error: HttpErrorResponse) => {
          if (environment.useMockApi) {
            return of({ success: false, data: { success: true } });
          } else {
            return of({
              success: false,
              message: error?.error?.errors[0]?.code,
            });
          }
        }),
      );
  }

  public verifyEmail(): Observable<VerifyEmailResponse> {
    const urlRef = `${this.apiUrl}auth/resend/verify-email`;
    return this.http.post(urlRef, '', { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        if (response.status === HttpStatusCode.Ok) {
          return response.body.data;
        } else {
          return { success: false };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        return of({
          success: false,
          message: error?.error?.error[0]?.code,
        });
      }),
    );
  }

  public postTrailOrder(
    batchId: number,
    enrollmentAnswers: EnrollDetail,
    customerId: string,
  ): Observable<CreateTrailOrderResponse> {
    const url = `${this.apiUrl}orders/trail`;
    const header = new HttpHeaders({
      'batch-id': batchId,
      'customer-id': customerId,
    });
    return this.http
      .post(url, enrollmentAnswers, { headers: header, observe: 'response' })
      .pipe(
        map((response: HttpResponse<any>) => {
          const status = response.status;
          if (status === HttpStatusCode.Created) {
            return response.body?.data;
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
