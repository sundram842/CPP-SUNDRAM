import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DashletComponent } from './components/dashlet/dashlet.component';
import { SharedModule } from '../shared/shared.module';
import { EnrollmentsSharedModule } from '../enrollments/shared/enrollments-shared.module';
import { MembersComponent } from '../global/components/member/member.component';
import { AppointmentComponent } from '../global/components/appointment/appointment.component';
import { InvoiceComponent } from '../global/components/invoice/invoice.component';
import { AppointmentDashletComponent } from './components/appointment-dashlet/appointment-dashlet.component';
import { InvoiceDashletComponent } from './components/invoice-dashlet/invoice-dashlet.component';
import { AppointmentsListComponent } from '../global/components/appointments-list/appointments-list.component';
import { InvoicesListComponent } from '../global/components/invoices-list/invoices-list.component';
import { MemberDashletComponent } from './components/member-dashlet/member-dashlet.component';
import { MembersListComponent } from '../global/components/members-list/members-list.component';
import { EnrollNowComponent } from './components/enroll-now/enroll-now.component';
import { UserModule } from '../user/user.module';
@NgModule({
  declarations: [
    DashboardComponent,
    DashletComponent,
    AppointmentDashletComponent,
    InvoiceDashletComponent,
    MemberDashletComponent,
    EnrollNowComponent,
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    EnrollmentsSharedModule,
    SharedModule,
    UserModule,
    //InvoicesSharedModule,
    MembersComponent,
    AppointmentComponent,
    InvoiceComponent,
    AppointmentsListComponent,
    InvoicesListComponent,
    MembersListComponent,
  ],
})
export class DashboardModule {}
