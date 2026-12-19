import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';
import { EnrollDetail } from './add-member';

export class TrailClassTimings {
  id?: number;

  from?: Date;

  to?: Date;
}
export class TrailPostBody {
  classId?: number;

  enrollAnswers?: EnrollDetail;
}

@Injectable({
  providedIn: 'root',
})
export class SlotTimeDetails implements Adapter<TrailClassTimings> {
  adapt(data: any): TrailClassTimings {
    const timings = new TrailClassTimings();
    try {
      timings.id = data.id;
      timings.from = new Date(data.from);
      timings.to = new Date(data.to);
    } catch (e) {
      console.log(e);
    }
    return timings;
  }
}
