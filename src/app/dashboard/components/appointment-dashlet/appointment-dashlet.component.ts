import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AppointmentContext } from '../../models/appointment-constant';
import { AppointmentViewallComponent } from 'src/app/appointments/components/appointment-viewall/appointment-viewall.component';

@Component({
  selector: 'app-appointment-dashlet',
  templateUrl: './appointment-dashlet.component.html',
  styleUrls: ['./appointment-dashlet.component.scss'],
})
export class AppointmentDashletComponent {
  public appointmentContext: AppointmentContext =
    AppointmentContext.APPOINTMENTS;

  public appointmentLength?: number;

  constructor(private dialog: MatDialog) {}

  public appointmentListView(): void {
    this.dialog.open(AppointmentViewallComponent, {
      width: '600px',
      panelClass: ['custommodal', 'appoinmentList'],
    });
  }

  public getAppointmentLength(appointmentLengthFromList: number) {
    this.appointmentLength = appointmentLengthFromList;
  }
}
