import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';
import { BasicUserInfo } from './eligible-user';
import { BasicUserInfoAdapter } from './basic-info';
export class Slot {
  id!: number;

  startDate?: Date;

  endDate?: Date;

  status?: string;

  instructor?: BasicUserInfo;

  cancelledReason?: string;

  cancelledAt?: Date;

  cancelledBy?: BasicUserInfo;
}
@Injectable({
  providedIn: 'root',
})
export class BatchClassAdapter implements Adapter<Slot> {
  adapt(data: any): Slot {
    const slot = new Slot();
    try {
      slot.id = data.id;
      slot.startDate = data.from ? new Date(data.from) : undefined;
      slot.endDate = data.to ? new Date(data.to) : undefined;
      slot.status = data.status;
      slot.instructor = data.instructor
        ? new BasicUserInfoAdapter().adapt(data.instructor)
        : new BasicUserInfo();
      slot.cancelledReason = data.cancelledReason;
      slot.cancelledAt = data.cancelledAt
        ? new Date(data.cancelledAt)
        : undefined;
      slot.cancelledBy = data.cancelledBy
        ? new BasicUserInfoAdapter().adapt(data.cancelledBy)
        : new BasicUserInfo();
    } catch (e) {
      console.log(e);
      throw e;
    }
    return slot;
  }
}
