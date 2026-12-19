import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { EnrollmentContext } from 'src/app/dashboard/models/appointment-constant';

@Component({
  selector: 'app-enrollment',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './enrollment.component.html',
  styleUrls: ['./enrollment.component.scss'],
})
export class EnrollmentComponent {
  @Input({ required: true }) enrollmentContext!: EnrollmentContext;

  public ngOnInit() {
    if (this.enrollmentContext === EnrollmentContext.ENROLLMENTS) {
      //need to implement api integration
    }

    if (this.enrollmentContext === EnrollmentContext.ENROLLMENTS_LIST) {
      //need to implement api integration
    }
  }
}
