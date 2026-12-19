import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  Cart,
  CartAdapter,
  CartPreviewReqBody,
  CreateOrderReqBody,
  InitiatePaymentReqBody,
} from '../models/cart';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { cartData } from 'src/mock-api/cart-preview';
import { TranslateService } from '@ngx-translate/core';
import { Order, OrderAdapter } from '../models/order';
import { orderDetails } from 'src/mock-api/order-details';

export interface CartResponse {
  success: boolean;
  cart?: Cart;
  message?: string;
}

export interface VerifyOrderResponse {
  success: boolean;
  message?: string;
  orderId?: string;
}

export interface CreateOrderResponse {
  success: boolean;
  orderId?: string;
  message?: string;
}

export interface OrderResponse {
  success: boolean;
  order?: Order;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private url: string = environment.apiUrl;

  public additionalData?: number | null;

  constructor(
    private http: HttpClient,
    private cartAdapter: CartAdapter,
    private translate: TranslateService,
    private orderAdapter: OrderAdapter,
  ) {}

  public sendData(data: number) {
    this.additionalData = data;
  }

  public getData() {
    return this.additionalData;
  }

  public clearData() {
    if (this.additionalData) {
      this.additionalData = null;
    }
  }

  public getCartPreviewData(
    cartInput: CartPreviewReqBody,
  ): Observable<CartResponse> {
    const url = `${this.url}cart/preview`;
    return this.http.post(url, cartInput, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode.Ok || status === HttpStatusCode.Created) {
          const data = response?.body?.data;
          return { success: true, cart: this.cartAdapter.adapt(data) };
        } else {
          return { success: false };
        }
      }),
      catchError(() => {
        if (environment.useMockApi) {
          return of({
            success: true,
            cart: this.cartAdapter.adapt(cartData.data),
          });
        } else {
          //todo: need to work on error messages
          return of({
            success: false,
            message: this.translate.instant('GLOBAL.ERROR'),
          });
        }
      }),
    );
  }

  public verifyOrder(
    batchId: number,
    studentId: string,
  ): Observable<VerifyOrderResponse> {
    const url = `${this.url}orders/verify-order/${studentId}`;
    const headers = new HttpHeaders().append('batch-Id', `${batchId}`);
    return this.http.get(url, { observe: 'response', headers: headers }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode.Ok) {
          const data = response?.body?.data;
          return { success: true, cart: data };
        } else {
          return { success: false };
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (environment.useMockApi) {
          return of({
            success: true,
            cart: this.cartAdapter.adapt(cartData.data),
          });
        } else {
          //todo: need to work on error messages
          return of({
            success: false,
            message: error?.error?.errors[0]?.code,
            orderId: error?.error?.errors[0]?.additionalInfo?.orderId,
          });
        }
      }),
    );
  }

  public initiatePayment(data: InitiatePaymentReqBody): Observable<any> {
    const url = `${this.url}payment/initiate`;
    return this.http.post(url, data);
  }

  public createOrder(
    orderInput: CreateOrderReqBody,
  ): Observable<CreateOrderResponse> {
    const url = `${this.url}orders`;
    return this.http.post(url, orderInput, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode.Ok || status === HttpStatusCode.Created) {
          const data = response?.body?.data;
          return { success: true, orderId: data?.orderId };
        } else {
          return { success: false };
        }
      }),
      catchError(() => {
        // if(error.statusCode === )
        //todo: need to work on error messages
        return of({
          success: false,
          message: this.translate.instant('GLOBAL.ERROR'),
        });
      }),
    );
  }

  public getOrderDetails(id: string): Observable<OrderResponse> {
    const url = `${this.url}orders/${id}`;

    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode.Ok) {
          const data = response?.body?.data;
          return { success: true, order: this.orderAdapter.adapt(data) };
        } else {
          return { success: false };
        }
      }),
      catchError(() => {
        //todo: need to work on error messages
        if (environment.useMockApi) {
          return of({
            success: true,
            order: this.orderAdapter.adapt(orderDetails.data),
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
