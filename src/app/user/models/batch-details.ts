import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';
export class BatchDetails {
  id!: number;

  status!: string;

  batchCode!: string;

  title!: string;

  description?: string;

  maxCapacity?: number;

  recurring!: boolean;

  startDate!: Date;

  endDate?: Date;
}
@Injectable({
  providedIn: 'root',
})
export class BatchDetailsAdapter implements Adapter<BatchDetails> {
  adapt(data: any): BatchDetails {
    const batchDetails = new BatchDetails();
    try {
      batchDetails.id = data.id;
      batchDetails.status = data.status;
      batchDetails.batchCode = data.batchCode;
      batchDetails.title = data.title;
      batchDetails.description = data.description;
      batchDetails.maxCapacity = data.maxCapacity;
      batchDetails.recurring = data.recurring;
      batchDetails.startDate = new Date(data.from);
      batchDetails.endDate = new Date(data.to);
    } catch (e) {
      console.log(e);
      throw e;
    }
    return batchDetails;
  }
}
