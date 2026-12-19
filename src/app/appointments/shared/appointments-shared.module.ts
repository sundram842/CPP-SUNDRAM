import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AppointmentComponent } from 'src/app/global/components/appointment/appointment.component';
import { AppointmentViewallComponent } from '../components/appointment-viewall/appointment-viewall.component';
import { AppointmentsListComponent } from 'src/app/global/components/appointments-list/appointments-list.component';

@NgModule({
  declarations: [AppointmentViewallComponent],
  exports: [
    //AppointmentComponent,
    MatProgressSpinnerModule,
  ],
  imports: [
    CommonModule,
    SharedModule,
    MatProgressSpinnerModule,
    AppointmentComponent,
    AppointmentsListComponent,

    //DashboardModule
  ],
})
export class AppointmentsSharedModule {}
