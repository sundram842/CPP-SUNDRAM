import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentsListComponent } from '../appointments-list/appointments-list.component';
import { AppointmentContext } from 'src/app/dashboard/models/appointment-constant';

@Component({
  selector: 'app-member-appointment-list',
  standalone: true,
  imports: [CommonModule, AppointmentsListComponent],
  templateUrl: './member-appointment-list.component.html',
  styleUrls: ['./member-appointment-list.component.scss'],
})
export class MemberAppointmentListComponent {
  @Input({ required: true }) impersonationId!: string;

  @Input({ required: true }) selectedTab!: number;

  public appointmentContext: AppointmentContext =
    AppointmentContext.MEMBERS_APPOINTMENT_LIST;

  public tab!: number;

  public ngOnChanges() {
    this.tab = this.selectedTab;
  }
}
