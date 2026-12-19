import {
  StudentDetails,
  StudentDetailsAdapter,
} from 'src/app/user/models/student-details';
import { BatchDetails, BatchDetailsAdapter } from './batch-details';
import { ClassDetails, ClassDetailsAdapter } from './class-details';
import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';

export class TrialConfirmation {
  batchDetails!: BatchDetails;

  classDetails!: ClassDetails;

  studentDetails!: StudentDetails;
}

@Injectable({
  providedIn: 'root',
})
export class TrialConfirmationAdapter implements Adapter<TrialConfirmation> {
  adapt(data: any): TrialConfirmation {
    const trialConfirmation = new TrialConfirmation();
    try {
      trialConfirmation.batchDetails = data.batchDetails
        ? new BatchDetailsAdapter().adapt(data.batchDetails)
        : new BatchDetails();
      trialConfirmation.classDetails = data.classDetails
        ? new ClassDetailsAdapter().adapt(data.classDetails)
        : new ClassDetails();
      trialConfirmation.studentDetails = data.studentDetails
        ? new StudentDetailsAdapter().adapt(data.studentDetails)
        : new StudentDetails();
    } catch (e) {
      console.log(e);
      throw e;
    }

    return trialConfirmation;
  }
}
