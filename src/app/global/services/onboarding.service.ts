// import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams, HttpResponse, HttpStatusCode } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { TranslateService } from '@ngx-translate/core';
// import { Observable, of } from 'rxjs';
// import { catchError, map } from 'rxjs/operators';
// import { continueOnboardingSurveyJson, surveyJson } from 'src/app/login/components/onboarding/sampleJson';
// import { environment } from 'src/environments/environment';
// import { loginResponse } from 'src/mock-api/login-response';
// import { registerResponse } from 'src/mock-api/register';
// import { LoginResponse, LoginResponseAdapter, RegisterResponse, RegisterResponseAdapter, UserForm } from '../models/login-details';
// import { Onboarding, Register } from '../models/onboarding';

// export interface PostEmailResponse {
//   success: boolean;
//   message?: string;
// }
// export interface PostLoginResponse {
//   success: boolean;
//   data?: LoginResponse;
//   message?:string;
// }

// export interface PostRegisterResponse {
//   success: boolean;
//   //data?: RegisterResponse;
//   data?: LoginResponse;
//   //userId?: string;
//   message?:string;
// }
// export interface PostOnboardingResponse {
//   success: boolean;
//   message?:string
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class OnboardingService {
//   private apiUrl: string = environment.apiUrl;
//   private mockApiUrl:string = environment.mockApiUrl;
//   constructor(
//     private readonly http: HttpClient,
//     private readonly translate: TranslateService,
//     private readonly registerResponseAdapter: RegisterResponseAdapter,
//     private readonly loginResponseAdapter: LoginResponseAdapter
//   ) { }

//   public clrRegisterSourceFromLocal():void {
//     localStorage.removeItem('registerSource');
//   }

//   public postEmail(postBody: UserForm): Observable<PostEmailResponse> {
//     const urlRef = `${this.apiUrl}auth/check-email`;
//     return this.http.post(urlRef, postBody, { observe: 'response' }).pipe(
//       map((response: HttpResponse<any>) => {
//         if (response.status === HttpStatusCode.Ok) {
//           return response.body.data;
//         } else {
//           return { success: false };
//         }
//       }),
//       catchError((error: HttpErrorResponse) => {
//         return of({
//           success: false,
//           message: this.translate.instant('GLOBAL.ERROR'),
//         });
//       }),
//     );
//   }

//   public registerUser(postBody: Register): Observable<PostRegisterResponse> {
//     const urlRef = `${this.apiUrl}auth/register`;
//     return this.http.post(urlRef, postBody, { observe: 'response' }).pipe(
//       map((response: HttpResponse<any>) => {
//         //throw new Error();
//         if (response.status === HttpStatusCode.Created) {
//           return response.body.data;
//         } else {
//           return { success: true };
//         }
//       }),
//       catchError((error: HttpErrorResponse) => {
//        // throw new Error();
//         if (environment.useMockApi) {
//           // return of({ success: true, data: this.registerResponseAdapter.adapt(registerResponse.data)})
//           return of({ success: true, data: this.loginResponseAdapter.adapt(loginResponse.data)})
//         } else {
//           return of({
//             success: false,
//             message: this.translate.instant('BATCH.ERROR_MESSAGE'),
//           });
//         }
//       })
//     );
//   }

//   public postOnboarding(postBody: Onboarding): Observable<PostOnboardingResponse> {
//     const urlRef = `${this.mockApiUrl}onboarding/response`;
//     return this.http.post(urlRef, postBody, { observe: 'response' }).pipe(
//       map((response: HttpResponse<any>) => {
//         if (response.status === HttpStatusCode.Ok) {
//           return { success: true };
//         } else {
//           return { success: false };
//         }
//       }),
//       catchError((error: HttpErrorResponse) => {
//         if (environment.useMockApi) {
//           return of({ success: true, data: {success:true}})
//         } else {
//           return of({
//             success: false,
//             message: this.translate.instant('BATCH.ERROR_MESSAGE'),
//           });
//         }
//       })
//     );
//   }

//   public loginUser(postBody: UserForm): Observable<PostLoginResponse> {
//     const urlRef = `${this.mockApiUrl}auth/login`;
//     return this.http.post(urlRef, postBody, { observe: 'response' }).pipe(
//       map((response: HttpResponse<any>) => {
//         if (response.status === HttpStatusCode.Ok) {
//           return { success: true };
//         } else {
//           return { success: false };
//         }
//       }),
//       catchError((error: HttpErrorResponse) => {
//         if (environment.useMockApi) {
//           return of({ success: false, data: this.loginResponseAdapter.adapt(loginResponse.data)})
//         } else {
//           return of({
//             success: false,
//             message: this.translate.instant('BATCH.ERROR_MESSAGE'),
//           });
//         }
//       })
//     );
//   }

//   public getOnboardingQuestions(): Observable<any> {
//     const email = localStorage.getItem('registerSource');
//     let params=new HttpParams();
//     if(email!==null){
//       params = params.set('registerSource', email);
//     }
//     const url: string = `${this.mockApiUrl}public/onboarding/questions`;
//     return this.http.get(url, { observe: 'response',params:params }).pipe(
//       map((response: HttpResponse<any>) => {
//         const status = response?.status;
//         if (status === HttpStatusCode?.Ok) {
//           const data = response?.body?.data;
//           return {
//             success: true,
//             data: data
//             //batch: this.batchAdapter.adapt(data),
//           };
//         } else {
//           return { success: true, batch: {} };
//         }
//       }),
//       catchError((error: HttpErrorResponse) => {
//         if (environment.useMockApi) {
//           return of({ success: true, data: surveyJson})
//         } else {
//           return of({
//             success: false,
//             message: this.translate.instant('BATCH.ERROR_MESSAGE'),
//           });
//         }
//       })
//     );
//   }

//   getContinueOnboardingQuestions(){
//     const headers = new HttpHeaders().append('x-o-variant', '200_success');
//     const url: string = `${this.mockApiUrl}onboarding/questions`;
//     return this.http.get(url, { observe: 'response'}).pipe(
//       map((response: HttpResponse<any>) => {
//         const status = response?.status;
//         if (status === HttpStatusCode?.Ok) {
//           const data = response?.body?.data;
//           return {
//             success: true,
//             data: data
//             //batch: this.batchAdapter.adapt(data),
//           };
//         } else {
//           return { success: true, batch: {} };
//         }
//       }),
//       catchError((error: HttpErrorResponse) => {
//         if (environment.useMockApi) {
//           return of({ success: true, data: continueOnboardingSurveyJson})
//         } else {
//           return of({
//             success: false,
//             message: this.translate.instant('BATCH.ERROR_MESSAGE'),
//           });
//         }
//       })
//     );
//   }
// }
