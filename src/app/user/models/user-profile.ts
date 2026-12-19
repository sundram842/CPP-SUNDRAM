import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';
import { BasicUserInfo, User } from './eligible-user';
import { Location, LocationAdapter } from 'src/app/location/models/location';
import { BasicUserInfoAdapter } from './basic-info';

@Injectable({
  providedIn: 'root',
})
export class UserProfileAdapter implements Adapter<User> {
  adapt(data: any): User {
    const user = new User();
    try {
      user.id = data?.id;
      user.email = data?.email;
      if (data.email) {
        user.maskedEmail = this.maskEmail(data?.email);
      }

      user.contactNumber = data?.mobile;
      user.maskedContactNumber = this.maskPhoneNumber(data?.mobile);
      user.firstName = data?.firstName;
      user.lastName = data?.lastName;
      user.setDisplayName(data?.displayName);
      user.gender = data?.gender;
      user.age = data?.age ?? '-';

      user.dob = new Date(data?.dob);
      if (data?.dob) {
        const today: Date = new Date();
        const birthDate: Date = new Date(data?.dob);
        user.age = today.getFullYear() - birthDate.getFullYear();
      }

      user.address = data.address
        ? new LocationAdapter().adapt(data.address)
        : new Location();
      user.updatedAt = data.lastModifiedAt;
      user.updatedBy = data?.lastModifiedBy
        ? new BasicUserInfoAdapter().adapt(data?.lastModifiedBy)
        : new BasicUserInfo();
      user.createdAt = data?.created_at;
      user.createdBy = data?.created_by;
      user.isPrimary = data?.isPrimary;
      user.isStudent = data?.isStudent;
      user.relation = data?.relation;
      user.referralCode = data?.referralCode;
      user.referralLimitReached = data?.referralLimitReached;
      user.referralLimit = data?.referralLimit;
      user.isEmailVerified = data?.isEmailVerified;
      user.pendingOnboarding = data?.onboardingPending;
      user.addressId = data?.onboardingAnswers?.addressId;
      user.source = data?.onboardingAnswers?.howDidYouHear;
    } catch (error) {
      console.log(error);
    }
    return user;
  }

  private maskPhoneNumber(phoneNumber: string): string {
    if (phoneNumber) {
      const visiblePartStart = phoneNumber.substring(0, 1);
      const visiblePartStartMiddle = phoneNumber.substring(4, 5);
      const visiblePartEnd = phoneNumber.substring(phoneNumber.length - 4);
      return `${visiblePartStart}XXX${visiblePartStartMiddle} XXX-${visiblePartEnd}`;
    } else {
      return phoneNumber;
    }
  }

  private maskEmail(email: string): string {
    const atIndex = email.indexOf('@');

    if (atIndex !== -1) {
      const preFix = email.substring(0, atIndex);
      const length = preFix.length;
      if (length > 3) {
        const prefix = email.substring(0, 3);
        const domain = email.substring(atIndex);
        const maskedPart = '*'.repeat(atIndex - 3);
        return `${prefix}${maskedPart}${domain}`;
      } else if (length <= 3 && length !== 1) {
        const prefix = email.substring(0, 1);
        const domain = email.substring(atIndex);
        const maskedPart = '*'.repeat(atIndex - 1);
        return `${prefix}${maskedPart}${domain}`;
      } else if (length === 1) {
        //const prefix = email.substring(0,0);
        const domain = email.substring(atIndex);
        const maskedPart = '*'.repeat(atIndex);
        return `${maskedPart}${domain}`;
      } else {
        return email;
      }
    } else {
      throw new Error(`Invalid email format: ${email}`);
    }
  }
}
export const userData = {
  id: '31e42e70-82fe-481a-964f-64f0d3fd989b',
  email: 'prudhvi.nadimpalli@gmail.com',
  contactNumber: 1234567890,
  firstName: 'prudhivi',
  lastName: 'nadim',
  displayName: 'Rockstar',
  gender: 'male',
  isEmailVerified: false,
  dob: new Date('1998-06-21'),
  // "referralCode": "5NGB9O",
  // "referralLimitReached": false,
  // "referralLimit": null,
  lastModifiedAt: '2023-12-04T11:00:000Z',
  // "lastModifiedBy": {
  //     "id": "31e42e70-82fe-481a-964f-64f0d3fd989b",
  //     "firstName": "prudhivi",
  //     "lastName": "nadim",
  //     "displayName": "Rockstar"
  // }
};
