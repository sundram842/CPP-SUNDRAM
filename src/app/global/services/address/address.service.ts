import { HttpClient, HttpResponse, HttpStatusCode } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Address, AddressAdapter } from '../../models/address';

export interface AddressResponse {
  success: boolean;
  data?: Address;
}
@Injectable({
  providedIn: 'root',
})
export class AddressService {
  private apiUrl: string = environment.apiUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly addressAdapter: AddressAdapter,
  ) {}

  public getAddress(id: number) {
    const url: string = `${this.apiUrl}address/${id}`;
    return this.http.get(url, { observe: 'response' }).pipe(
      map((response: HttpResponse<any>) => {
        const status = response?.status;
        if (status === HttpStatusCode?.Ok) {
          const result = response?.body?.data;

          return {
            success: true,
            data: this.addressAdapter.adapt(result),
          };
        } else {
          return {
            success: true,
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
