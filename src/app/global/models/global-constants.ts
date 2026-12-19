import { Injectable } from '@angular/core';
import { Adapter } from '../utils/adapter';

export enum HeaderLink {
  classes,
  dashboard,
  invite,
  changePassword,
  notifications,
  profile,
  studentSelection,
  locations,
  view,
}

export interface GenericResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface GenericArrayResponse<T> {
  success: boolean;
  data?: T[];
  message?: string;
}

export interface LookupData {
  ab: boolean;
  key: string;
  value: string;
  isShow?: boolean;
}

export interface OrderReason {
  errMsg: string;
  orderId: string;
}

export interface StateInfo {
  id: number;
  name: string;
  state_code: string;
  latitude: string;
  longitude: string;
  type: string;
}
export enum MemberBasicInfo {
  MEMBER_DETAILS = 'member details',
  PROFILE = 'profile',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

@Injectable({
  providedIn: 'root',
})
export class LookupAdapter implements Adapter<LookupData> {
  adapt(data: any): LookupData {
    let lookup: LookupData = {} as LookupData;
    lookup.key = String(data.key);
    lookup.value = String(data.value);
    return lookup;
  }
}

@Injectable({
  providedIn: 'root',
})
export class StateAdapter implements Adapter<LookupData> {
  adapt(data: any): LookupData {
    let lookup: LookupData = {} as LookupData;
    lookup.key = String(data.state_code);
    lookup.value = String(data.name);
    return lookup;
  }
}
@Injectable({
  providedIn: 'root',
})
export class MembersList implements Adapter<LookupData> {
  adapt(data: any): LookupData {
    let lookup: LookupData = {} as LookupData;
    lookup.key = String(data.id);
    if (!data.displayName) {
      if (data.firstName && data.lastName) {
        lookup.value = String(`${data.firstName} ${data.lastName}`);
      } else if (data.lastName && !data.firstName) {
        lookup.value = String(data.lastName);
      } else if (data.firstName && !data.lastName) {
        lookup.value = String(data.firstName);
      } else {
        lookup.value = String(data.id);
      }
    } else {
      lookup.value = String(data.displayName);
    }

    return lookup;
  }
}
export enum SettingsEnum {
  TAX = 'tax',
  SKIPONBOARDING = 'skipOnboarding',
  SHOWREFFERAL = 'showReferral',
}

export enum PageEnum {
  REFERRALCODE = 'referralCode',
}
