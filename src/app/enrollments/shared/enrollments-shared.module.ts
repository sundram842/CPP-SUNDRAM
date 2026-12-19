import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { EnrollmentsComponent } from '../components/enrollments/enrollments.component';
import { EnrollmentListComponent } from '../components/enrollment-list/enrollment-list.component';
import { EnrollmentDetailsComponent } from '../components/enrollment-details/enrollment-details.component';
import { EnrollmentComponent } from 'src/app/global/components/enrollment/enrollment.component';

@NgModule({
  declarations: [
    EnrollmentsComponent,
    EnrollmentListComponent,
    EnrollmentDetailsComponent,
    //EnrollmentComponent,
  ],
  exports: [
    EnrollmentsComponent,
    EnrollmentListComponent,

    EnrollmentDetailsComponent,
    EnrollmentComponent,
  ],
  imports: [CommonModule, SharedModule, EnrollmentComponent],
})
export class EnrollmentsSharedModule {}
