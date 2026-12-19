import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { loginResponse } from 'src/mock-api/login-response';
import {
  LoginResponse,
  LoginResponseAdapter,
  RegisterResponseAdapter,
} from '../../models/login-details';
import { Onboarding, Register } from '../../models/onboarding';

import {
  continueOnboardingSurveyJson,
  surveyJson,
} from '../../constants/sampleJson';
import { GenericResponse } from '../../../global/models/global-constants';
import { RegisterSource } from 'src/app/login/models/login-constant';

export interface PostEmailResponse {
  success: boolean;
  message?: string;
}
export interface PostLoginResponse {
  success: boolean;
  data?: LoginResponse;
  message?: string;
}
export interface PostRegisterResponse {
  success: boolean;
  //data?: RegisterResponse;
  data?: LoginResponse;
  //userId?: string;
  message?: string;
}
export interface PostOnboardingResponse {
  success: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class OnboardingService {
  private apiUrl: string = environment.apiUrl;

  private mockApiUrl: string = environment.mockApiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly translate: TranslateService,
    private readonly registerResponseAdapter: RegisterResponseAdapter,
    private readonly loginResponseAdapter: LoginResponseAdapter,
  ) {}

  public registerUser(postBody: Register): Observable<PostRegisterResponse> {
    const urlRef = `${this.apiUrl}auth/register`;
    return this.http.post(urlRef, postBody, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        if (
          response.status === HttpStatusCode.Ok ||
          response.status === HttpStatusCode.Created
        ) {
          return { success: true, data: response.body.data };
        } else {
          return { success: false };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        // throw new Error();
        if (environment.useMockApi) {
          // return of({ success: true, data: this.registerResponseAdapter.adapt(registerResponse.data)})
          return of({
            success: true,
            data: this.loginResponseAdapter.adapt(loginResponse.data),
          });
        } else {
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
            //message: this.translate.instant('BATCH.ERROR_MESSAGE'),
          });
        }
      }),
    );
  }

  public postOnboarding(
    postBody: Onboarding,
  ): Observable<PostOnboardingResponse> {
    const urlRef = `${this.apiUrl}onboarding/answers`;
    return this.http.post(urlRef, postBody, { observe: 'response' }).pipe(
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
            //message: this.translate.instant('BATCH.ERROR_MESSAGE'),
          });
        }
      }),
    );
  }

  public getOnboardingQuestions(
    registerSource: RegisterSource,
  ): Observable<any> {
    if (!registerSource) {
      return of({ success: false, message: 'invalid_register_source' });
    }
    new HttpParams().set('registerSource', registerSource);
    return of({ success: true, data: surveyJson });
    // const url: string = `${this.apiUrl}public/onboarding/questions`;
    // return this.http.get(url, { observe: 'response', params }).pipe(
    //   map((response: HttpResponse<any>) => {
    //     const status = response?.status;
    //     if (status === HttpStatusCode?.Ok) {
    //       const data = response?.body?.data;
    //       return {
    //         success: true,
    //         data: data,
    //         //batch: this.batchAdapter.adapt(data),
    //       };
    //     } else {
    //       return { success: true, batch: {} };
    //     }
    //   }),
    //   catchError((error: HttpErrorResponse) => {
    //     // if (environment.useMockApi) {
    //     return of({
    //       success: true,
    //       data: {
    //         pages: [
    //           {
    //             name: 'page1',
    //             elements: [
    //               {
    //                 type: 'address',
    //                 name: 'question2',
    //                 title: 'Address',
    //               },
    //               {
    //                 type: 'set_password',
    //                 name: 'question2',
    //                 title: 'Set Password',
    //               },
    //               {
    //                 type: 'dropdown',
    //                 placeholder: 'Select a country...',
    //                 choicesByUrl: {
    //                   url: 'https://surveyjs.io/api/CountriesExample',
    //                 },
    //               },
    //             ],
    //           },
    //         ],
    //       },
    //     });
    //     // } else {
    //     //   return of({
    //     //     success: false,
    //     //     message: this.translate.instant('BATCH.ERROR_MESSAGE'),
    //     //   });
    //     // }
    //   })
    // );
  }

  public getContinueOnboardingQuestions() {
    const url: string = `${this.apiUrl}onboarding/questions`;
    //TODO: Need to fix the issue in backend and revert this hardcoded json
    return of({ success: true, data: continueOnboardingSurveyJson });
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
          return of({ success: true, data: continueOnboardingSurveyJson });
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
}
