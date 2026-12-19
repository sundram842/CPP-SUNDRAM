import { Injectable } from '@angular/core';
import { Adapter } from '../utils/adapter';

export class EnrollmentAnswers {
  orderId!: string;

  guardians!: string[];

  medicalAllergies?: string[];

  medicalHistory?: string[];

  emergencyContacts?: string[];
}

@Injectable({
  providedIn: 'root',
})
export class EnrollmentAnswersAdapter implements Adapter<EnrollmentAnswers> {
  adapt(data: any): EnrollmentAnswers {
    const enrollmentAnswers = new EnrollmentAnswers();
    try {
      enrollmentAnswers.orderId = data.orderId;
      enrollmentAnswers.guardians = data.guardians;
      enrollmentAnswers.medicalAllergies = data.medicalAllergies;
      enrollmentAnswers.medicalHistory = data.medicalHistory;
      enrollmentAnswers.emergencyContacts = data.emergencyContacts;
    } catch (e) {
      console.log(e);
    }
    return enrollmentAnswers;
  }
}
