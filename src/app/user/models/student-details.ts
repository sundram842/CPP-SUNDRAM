import { Injectable } from '@angular/core';
import { User } from 'src/app/batch/models/user';
import { Adapter } from 'src/app/global/utils/adapter';

export class StudentDetails extends User {
  enrollmentQuestions!: any;

  enrollmentAnswers!: any;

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

@Injectable({
  providedIn: 'root',
})
export class StudentDetailsAdapter implements Adapter<StudentDetails> {
  adapt(data: any): StudentDetails {
    const studentDetails = new StudentDetails();
    try {
      studentDetails.id = data.id;
      studentDetails.firstName = data.firstName;
      studentDetails.lastName = data.lastName;
      studentDetails.displayName = data.displayName;
      studentDetails.setDisplayName();
      studentDetails.enrollmentAnswers = data.enrollmentAnswers;
      studentDetails.enrollmentQuestions = data.enrollmentQuestions;
    } catch (e) {
      console.log(e);
      throw e;
    }
    return studentDetails;
  }
}
