import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';

export class ClassDetails {
  id!: number;

  startDate!: Date;

  endDate!: Date;
}
@Injectable({
  providedIn: 'root',
})
export class ClassDetailsAdapter implements Adapter<ClassDetails> {
  adapt(data: any): ClassDetails {
    const classDetails = new ClassDetails();
    try {
      classDetails.id = data.id;
      classDetails.startDate = new Date(data.from);
      classDetails.endDate = new Date(data.to);
    } catch (e) {
      console.log(e);
      throw e;
    }
    return classDetails;
  }
}
