import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentSummary } from 'src/app/dashboard/models/appointment';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { AppointmentDetailComponent } from '../appointment-detail/appointment-detail.component';
import {
  AppointmentContext,
  AppointmentSource,
} from 'src/app/dashboard/models/appointment-constant';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, SharedModule, MatProgressSpinnerModule],
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.scss'],
})
export class AppointmentComponent {
  public context = AppointmentContext;

  public impIdForDetail!: string;

  @Input({ required: true }) appointmentData!: AppointmentSummary;

  @Input({ required: true }) appointmentContext!: AppointmentContext;

  @Input({ required: false }) impersonationId?: string;

  public appointmentSource = AppointmentSource;

  constructor(private dialog: MatDialog) {}

  public ngOnInit() {
    if (this.impersonationId) {
      this.impIdForDetail = this.impersonationId;
    } else {
      this.impIdForDetail = this.appointmentData.for.id;
    }
  }

  public appointmentDetails(
    id: string,
    impersonationId: string,
    batchId: number,
  ): void {
    const dataObject = {
      id: id,
      impersonationId: impersonationId,
      batchId: batchId,
    };
    this.dialog.open(AppointmentDetailComponent, {
      width: '450px',
      panelClass: ['custommodal', 'appoinmentDetailsmodal'],
      data: dataObject,
      disableClose: true,
    });
  }
}
