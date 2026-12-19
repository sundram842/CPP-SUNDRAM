import { Component } from '@angular/core';
import { EnrollmentContext } from 'src/app/dashboard/models/appointment-constant';

@Component({
  selector: 'app-enrollment-list',
  templateUrl: './enrollment-list.component.html',
  styleUrls: ['./enrollment-list.component.scss'],
})
export class EnrollmentListComponent {
  public enrollmentContext: EnrollmentContext =
    EnrollmentContext.ENROLLMENTS_LIST;
}
