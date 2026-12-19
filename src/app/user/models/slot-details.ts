import { Injectable } from '@angular/core';
import { SlotTimeDetails, TrailClassTimings } from './slot-date-details';
import { Adapter } from 'src/app/global/utils/adapter';

export class SlotDetails {
  id!: string;

  email?: string;

  displayName?: string;

  firstName?: string;

  lastName?: string;

  mobile?: string;

  dob?: string;

  gender?: string;

  source?: string;

  classDetails?: TrailClassTimings;
}

@Injectable({
  providedIn: 'root',
})
export class SlotAdapter implements Adapter<SlotDetails> {
  adapt(data: any): SlotDetails {
    const trailDetails = new SlotDetails();
    try {
      trailDetails.id = data.id;
      trailDetails.firstName = data.firstName;
      trailDetails.lastName = data.lastName;
      trailDetails.classDetails = data.classDetails
        ? new SlotTimeDetails().adapt(data.classDetails)
        : new TrailClassTimings();
    } catch (e) {
      console.log(e);
    }
    return trailDetails;
  }
}
