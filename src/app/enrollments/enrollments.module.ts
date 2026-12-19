import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EnrollmentsRoutingModule } from './enrollments-routing.module';
// import { EnrollmentsComponent } from './components/enrollments/enrollments.component';
// import { EnrollmentListComponent } from './components/enrollment-list/enrollment-list.component';
import { SharedModule } from '../shared/shared.module';
import { EnrollmentComponent } from '../global/components/enrollment/enrollment.component';

@NgModule({
  declarations: [
    // EnrollmentsComponent,
    // EnrollmentListComponent
  ],
  imports: [
    CommonModule,
    EnrollmentsRoutingModule,
    SharedModule,
    EnrollmentComponent,
  ],
})
export class EnrollmentsModule {}
