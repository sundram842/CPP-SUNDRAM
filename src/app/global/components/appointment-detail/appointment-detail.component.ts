import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { Subscription } from 'rxjs';
import {
  AppointmentDetailResponse,
  AppointmentService,
} from '../../services/appointments/appointment.service';
import { AppointmentDetail } from 'src/app/dashboard/models/appointment';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  AppointmentData,
  AppointmentSource,
} from 'src/app/dashboard/models/appointment-constant';
import { EnrollStudentComponent } from 'src/app/user/components/enroll-student/enroll-student.component';
import { Router } from '@angular/router';
import { SessionService } from '../../services/session-service/session.service';
import { BatchService } from 'src/app/batch/data-providers/batch.service';
import { CommonService } from '../../shared/data-providers/common.service';
import { Batch } from 'src/app/batch/models/batch';
interface AppointmentDetailsData {
  id: string;
  impersonationId: string;
  batchId?: string;
}

@Component({
  selector: 'app-appointment-detail',
  standalone: true,
  imports: [CommonModule, MaterialModule, TranslateModule],
  templateUrl: './appointment-detail.component.html',
  styleUrls: ['./appointment-detail.component.scss'],
})
export class AppointmentDetailComponent {
  public showError: boolean = false;

  public errorMessage?: string;

  public appointmentLoading: boolean = false;

  private getAppointmentDetailsSub!: Subscription;

  public appointmentData!: AppointmentDetail;

  public appointmentLength?: number;

  public batch?: Batch;

  public appointmentSource = AppointmentSource;

  public appointmentPaymentStatus = AppointmentData;

  constructor(
    private appointmentService: AppointmentService,
    @Inject(MAT_DIALOG_DATA) public data: AppointmentDetailsData,
    private translate: TranslateService,
    private readonly snackBar: MatSnackBar,
    private dialog: MatDialog,
    private dailogRef: MatDialogRef<AppointmentDetailComponent>,
    private router: Router,
    private sessionService: SessionService,
    private batchService: BatchService,
    private commonService: CommonService,
  ) {}

  public ngOnInit() {
    this.getAppointmentDetail();
    if (this.data?.batchId) {
      this.getBatchDetails(Number(this.data.batchId));
      this.sessionService.setBatchId(this.data.batchId);
    }
    if (this.data.impersonationId)
      this.sessionService.setCustomer(this.data.impersonationId);
    this.getBatchPlan();
  }

  private getBatchDetails(id: number): void {
    this.batchService.getBatchDetails(id).subscribe((res) => {
      if (res?.success && res?.batch) {
        this.showError = false;
        this.batch = res.batch;
      } else {
        this.showError = true;
        this.errorMessage = res?.message;
      }
    });
  }

  public getBatchPlan() {
    if (this.data.batchId) {
      const batchId = parseInt(this.data.batchId);
      this.batchService.getBatchPlans(batchId).subscribe((response) => {
        if (response.success && response.plan) {
          this.showError = false;
          response.plan.map((plan) => {
            if (plan.default) {
              localStorage.setItem('plan', JSON.stringify(plan));
            }
          });
        } else {
          this.showError = true;
          this.errorMessage = response.message;
        }
      });
    }
  }

  private getAppointmentDetail(): void {
    if (this.data.id) {
      const appointmentId = parseInt(this.data.id);
      this.appointmentLoading = true;
      this.getAppointmentDetailsSub = this.appointmentService
        .getAppointmentDetail(appointmentId, this.data.impersonationId)
        .subscribe({
          next: (res: AppointmentDetailResponse) => {
            if (res?.success && res?.data) {
              this.showError = false;
              this.appointmentData = res.data;
            } else {
              this.errorMessage = res.message;
            }
            this.appointmentLoading = false;
          },
          error(err) {
            console.log(err);
          },
        });
    }
  }

  public openSnackBar(msg: string, duration: number = 5000) {
    if (msg)
      this.snackBar.open(msg, this.translate.instant('GLOBAL.OK'), {
        duration: duration,
      });
  }

  public ngOnDestroy() {
    if (this.getAppointmentDetailsSub) {
      this.getAppointmentDetailsSub.unsubscribe();
    }
  }

  public toPaidClass(name: string) {
    this.dailogRef.close(true);
    this.dialog
      .open(EnrollStudentComponent, {
        width: '950px',
        panelClass: ['fullscreenpopup', 'enrollStudentPopup'],
        disableClose: true,
        data: {
          batchId: this.data.batchId,
          studentId: this.data.impersonationId,
          trailStatus: false,
          studentName: name,
        },
      })
      .afterClosed()
      .subscribe((response) => {
        if (response) {
          this.commonService.setDialogClose(true);
          this.router.navigateByUrl('/checkout');
        }
      });
  }
}
