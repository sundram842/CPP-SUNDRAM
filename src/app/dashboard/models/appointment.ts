import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';
import { Location, LocationAdapter } from 'src/app/location/models/location';
import { BasicUserInfoAdapter } from 'src/app/user/models/basic-info';
import { BasicUserInfo } from 'src/app/user/models/eligible-user';

export class AppointmentSummary {
  id!: string;

  title!: string;

  from!: Date;

  to!: Date;

  status!: string;

  source!: string;

  for!: BasicUserInfo;

  batchId!: number;
}

@Injectable({
  providedIn: 'root',
})
export class AppointmentSummaryAdapter implements Adapter<AppointmentSummary> {
  adapt(data: any) {
    const appointmentSummary = new AppointmentSummary();
    try {
      appointmentSummary.id = data?.id;
      appointmentSummary.batchId = data.batchId;
      appointmentSummary.title = data?.title;
      appointmentSummary.from = new Date(data?.from);
      appointmentSummary.to = new Date(data?.to);
      appointmentSummary.status = data?.status;
      appointmentSummary.source = data?.source;
      appointmentSummary.for = data?.for
        ? new BasicUserInfoAdapter().adapt(data?.for)
        : new BasicUserInfo();
    } catch (e) {
      console.log(e);
      throw e;
    }
    return appointmentSummary;
  }
}
export class Instructor {
  id!: string;

  firstName!: string;

  displayName!: string;

  lastName!: string;

  setDisplayName(): void {
    if (this.displayName) {
      return;
    }
    if (this.firstName && this.lastName) {
      this.displayName = `${this.firstName} ${this.lastName}`;
    } else if (this.lastName && !this.firstName) {
      this.displayName = this.lastName;
    } else if (this.firstName && !this.lastName) {
      this.displayName = this.firstName;
    } else {
      this.displayName = String(this.id);
    }
  }
}

export class AppointmentDetail extends AppointmentSummary {
  reason!: string;

  instructor!: Instructor;

  location!: Location;

  maxCapacity!: number;

  studentsCount!: number;

  waitList!: boolean;
}
@Injectable({
  providedIn: 'root',
})
export class InstructorAdapter implements Adapter<Instructor> {
  adapt(data: any) {
    const instructor = new Instructor();
    try {
      instructor.id = data?.id;
      instructor.firstName = data?.firstName;
      instructor.lastName = data?.lastName;
      instructor.displayName = data?.displayName;
      instructor.setDisplayName();
    } catch (e) {
      console.log(e);
      throw e;
    }
    return instructor;
  }
}

@Injectable({
  providedIn: 'root',
})
export class AppointmentDetailAdapter implements Adapter<AppointmentDetail> {
  adapt(data: any) {
    const appointmentDetail = new AppointmentDetail();
    try {
      appointmentDetail.id = data?.id;
      appointmentDetail.title = data?.title;
      appointmentDetail.from = new Date(data?.from);
      appointmentDetail.to = new Date(data?.to);
      appointmentDetail.status = data?.status;
      appointmentDetail.source = data?.source;
      appointmentDetail.reason = data?.reason;
      appointmentDetail.maxCapacity = data?.maxCapacity;
      appointmentDetail.studentsCount = data?.studentsCount;
      appointmentDetail.waitList = data?.studentsCount >= data?.maxCapacity;
      appointmentDetail.for = data?.for
        ? new BasicUserInfoAdapter().adapt(data?.for)
        : new BasicUserInfo();
      appointmentDetail.instructor = data?.instructor
        ? new InstructorAdapter().adapt(data?.instructor)
        : new Instructor();
      appointmentDetail.location = data?.location
        ? new LocationAdapter().adapt(data?.location)
        : new Location();
    } catch (e) {
      console.log(e);
      throw e;
    }
    return appointmentDetail;
  }
}
