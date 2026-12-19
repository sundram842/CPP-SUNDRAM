import { Injectable } from '@angular/core';
import { Adapter } from '../utils/adapter';

export class Address {
  id!: number;

  streetName?: string;

  streetNumber?: number;

  suite?: string;

  city!: string;

  postalCode!: string;

  landmark?: string;

  state!: string;

  country!: string;

  stateCode!: string;
}
@Injectable({
  providedIn: 'root',
})
export class AddressAdapter implements Adapter<Address> {
  adapt(data: any): Address {
    const address = new Address();

    try {
      address.id = data?.id;
      address.city = data?.city;
      address.streetName = data?.streetName;
      address.country = data?.country;
      address.postalCode = data?.postalCode;
      address.streetNumber = data?.streetNumber;
      address.suite = data?.suite;
      address.landmark = data?.landmark;
      address.state = data?.state;
      address.stateCode = data?.stateCode;
    } catch (e) {
      console.log(e);
    }
    return address;
  }
}
