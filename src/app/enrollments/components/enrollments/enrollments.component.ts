import { Component } from '@angular/core';
import { EnrollmentContext } from 'src/app/dashboard/models/appointment-constant';

@Component({
  selector: 'app-enrollments',
  templateUrl: './enrollments.component.html',
  styleUrls: ['./enrollments.component.scss'],
})
export class EnrollmentsComponent {
  public enrollmentContext: EnrollmentContext = EnrollmentContext.ENROLLMENTS;
}
