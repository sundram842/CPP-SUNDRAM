import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentResponse } from 'src/app/dashboard/data-providers/dashboard.service';
import {
  AppointmentContext,
  Title,
} from 'src/app/dashboard/models/appointment-constant';

import { Subscription } from 'rxjs';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { AppointmentComponent } from '../appointment/appointment.component';
import { AppointmentSummary } from 'src/app/dashboard/models/appointment';
import { AppointmentService } from '../../services/appointments/appointment.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { environment } from 'src/environments/environment';
export interface DateEntry {
  [date: string]: AppointmentSummary[];
}

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, AppointmentComponent, SharedModule],
  templateUrl: './appointments-list.component.html',
  styleUrls: ['./appointments-list.component.scss'],
})
export class AppointmentsListComponent {
  @Input({ required: true }) appointmentContext!: AppointmentContext;

  @Input({ required: false }) impersonationId?: string;

  @Input({ required: false }) selectedTab?: number;

  @Output() sendAppointmentLength = new EventEmitter<number>();

  public showError: boolean = false;

  public errorMessage?: string;

  public appointmentsLoading: boolean = false;

  public appointmentsLimit: number = environment.limit;

  private getAppointmentSub!: Subscription;

  private getAppointmentForViewAllSub!: Subscription;

  private getAppointmentsForMemberSub!: Subscription;

  public appointmentData!: AppointmentSummary[];

  public title!: string;

  public groupedData?: DateEntry;

  public context = AppointmentContext;

  public appointmentLength?: number;

  public currentTab?: number;

  constructor(
    private appointmentService: AppointmentService,
    private translate: TranslateService,
    private snackBar: MatSnackBar,
  ) {}

  public ngOnInit() {
    //this.sendAppointmentLengthToDashlet()
    if (this.appointmentContext === AppointmentContext.APPOINTMENTS) {
      this.getAppointments();
    }

    if (this.appointmentContext === AppointmentContext.APPOINTMENTS_VIEW_ALL) {
      this.title = Title.UPCOMING_CLASSES;
      this.getAppointmentsForViewAll();
    }
  }

  public ngOnChanges() {
    this.currentTab = this.selectedTab;
    if (
      this.appointmentContext === AppointmentContext.MEMBERS_APPOINTMENT_LIST &&
      this.currentTab === 1
    ) {
      this.getAppointmentsForMember();
    }
  }

  sendAppointmentLengthToDashlet(appointmentLength: number) {
    //this.appointmentLength= this.appointmentData?.length;
    this.sendAppointmentLength.emit(appointmentLength);
  }

  private getAppointments(): void {
    this.appointmentsLoading = true;
    this.getAppointmentSub = this.appointmentService
      .getAppointment(this.appointmentsLimit)
      .subscribe({
        next: (res: AppointmentResponse) => {
          if (res?.success && res?.data) {
            this.showError = false;
            this.appointmentData = res.data.slice(0, 2);
            this.appointmentLength = this.appointmentData.length;
            this.sendAppointmentLengthToDashlet(this.appointmentLength);
          } else {
            this.showError = true;
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
            this.errorMessage = res.message;
          }
          this.appointmentsLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public openSnackBar(msg: string, duration: number = 5000) {
    if (msg)
      this.snackBar.open(msg, this.translate.instant('GLOBAL.OK'), {
        duration: duration,
      });
  }

  private getAppointmentsForViewAll(): void {
    this.appointmentsLoading = true;
    this.getAppointmentForViewAllSub = this.appointmentService
      .getAppointmentsForViewAll()
      .subscribe({
        next: (res: AppointmentResponse) => {
          if (res?.success && res?.data) {
            this.showError = false;
            this.appointmentData = res.data;
            this.dataForViewAll();
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
            this.errorMessage = res.message;
          }
          this.appointmentsLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private getAppointmentsForMember(): void {
    this.appointmentsLoading = true;
    if (this.impersonationId) {
      this.getAppointmentsForMemberSub = this.appointmentService
        .getAppointmentsForMember(this.impersonationId)
        .subscribe({
          next: (res: AppointmentResponse) => {
            if (res?.success && res?.data) {
              this.showError = false;
              this.appointmentData = res.data;
              this.dataForViewAll();
            } else {
              this.snackBar.open(
                this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
                this.translate.instant('OK'),
                { duration: 5000 },
              );
              this.errorMessage = res.message;
            }
            this.appointmentsLoading = false;
          },
          error(err) {
            console.log(err);
          },
        });
    }
  }

  private dataForViewAll() {
    this.groupedData = this.appointmentData?.reduce((result, currentObject) => {
      const date = currentObject?.from;
      if (date) {
        const yearMonthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
        if (date) {
          if (!result[yearMonthKey]) {
            result[yearMonthKey] = [];
          }
          result[yearMonthKey].push(currentObject);
        }
      }
      return result;
    }, {} as DateEntry);
  }

  public ngOnDestroy() {
    if (this.getAppointmentSub) {
      this.getAppointmentSub.unsubscribe();
    }
    if (this.getAppointmentForViewAllSub) {
      this.getAppointmentForViewAllSub.unsubscribe();
    }
    if (this.getAppointmentsForMemberSub) {
      this.getAppointmentsForMemberSub.unsubscribe();
    }
  }
}
