import { Component } from '@angular/core';
import { AppointmentContext } from 'src/app/dashboard/models/appointment-constant';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { AppointmentsListComponent } from 'src/app/global/components/appointments-list/appointments-list.component';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';

@Component({
  selector: 'app-appointment-viewall',
  standalone: true,
  imports: [CommonModule, AppointmentsListComponent],
  templateUrl: './appointment-viewall.component.html',
  styleUrls: ['./appointment-viewall.component.scss'],
})
export class AppointmentViewallComponent {
  public appointmentContext = AppointmentContext.APPOINTMENTS_VIEW_ALL;

  ngOnInit(): void {
    this.closeDialog();
  }

  constructor(
    private dialog: MatDialog,
    private commonService: CommonService,
    private matDialogRef: MatDialogRef<AppointmentViewallComponent>,
  ) {}

  // appointmentDetails (): void {
  //   const dialogRef = this.dialog.open(AppointmentDetailComponent, {
  //     width: '450px',
  //     panelClass: ['custommodal', 'appoinmentDetailsmodal'],
  //   });
  // }
  private closeDialog() {
    this.commonService.getDialogClose().subscribe((data) => {
      if (data) {
        this.matDialogRef.close();
      }
    });
  }
}
