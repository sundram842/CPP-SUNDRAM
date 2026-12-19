import { Component, ViewChild } from '@angular/core';
import {
  BatchResponse,
  BatchService,
} from 'src/app/batch/data-providers/batch.service';
import { Batch } from 'src/app/batch/models/batch';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { SlotSelectionCardComponent } from '../slot-selection-card/slot-selection-card.component';
import { Router } from '@angular/router';
import {
  EnrollAnswers,
  GetSlots,
  GetUserProfileData,
  StudentSelectionService,
} from '../../data-providers/student-selection.service';
import { Slot } from '../../models/batch-class';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Subscription, firstValueFrom } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { User } from '../../models/eligible-user';
import { EnrollDetail } from '../../models/add-member';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
const mediaQuery = '(max-width: 540px)';
const tabMediaQuery = '(max-width: 1024px)';
@Component({
  selector: 'app-slot-selection',
  templateUrl: './slot-selection.component.html',
  styleUrls: ['./slot-selection.component.scss'],
})
export class SlotSelectionComponent {
  @ViewChild(SlotSelectionCardComponent)
  slotSelectionCardComponent?: SlotSelectionCardComponent;

  public showError?: boolean;

  public errorMessage?: string;

  public batch?: Batch;

  public batchId!: number;

  public customerId!: string;

  public slotsLoader?: boolean;

  public batchSlots?: Slot[];

  public selectedSlot?: boolean;

  public isSmallScreen: boolean = false;

  public isTabScreen: boolean = false;

  public latestBatchId?: number;

  public studentId?: number;

  public studentDetail?: User;

  private getStudentDetailsSub!: Subscription;

  private trailDetailsSub!: Subscription;

  constructor(
    private readonly sessionService: SessionService,
    private readonly batchService: BatchService,
    private readonly router: Router,
    private readonly studentSelectionService: StudentSelectionService,
    private breakpointObserver: BreakpointObserver,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
    private commonService: CommonService,
  ) {}

  ngOnInit() {
    const batchId = this.sessionService.getBatchId();
    const studentId = this.sessionService.getStudentSelectionId();
    const customerId = this.sessionService.getCustomer();
    if (customerId) {
      this.customerId = customerId;
    }
    if (batchId) {
      this.batchId = parseInt(batchId);
      this.getBatchDetails(batchId);
    } else {
      const location = this.sessionService.getLocation();
      if (location) {
        this.router.navigate([`/classes/${location}`]);
      } else {
        this.router.navigate(['/locations']);
      }
    }
    if (studentId) {
      this.getStudentDetails(studentId);
    }
    this.breakpointObserver.observe([mediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
    this.breakpointObserver.observe([tabMediaQuery]).subscribe((state) => {
      this.isTabScreen = state.matches;
    });
    this.setPageTitle();
  }

  private getStudentDetails(studentId: string) {
    this.slotsLoader = true;
    this.getStudentDetailsSub = this.studentSelectionService
      .getMemberReferral(studentId)
      .subscribe({
        next: (val: GetUserProfileData) => {
          if (val?.success && val?.user) {
            this.studentDetail = val?.user;
            this.showError = false;
          } else {
            this.showError = true;
            this.snackBar.open(this.translate.instant('GLOBAL.ERROR'), 'OK', {
              duration: 3000,
            });
          }
          this.slotsLoader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private async getBatchDetails(batchId: string): Promise<void> {
    this.slotsLoader = true;
    const id = parseInt(batchId);

    try {
      const res: BatchResponse = await firstValueFrom(
        this.batchService.getBatchDetails(id),
      );

      if (res.success && res.batch) {
        this.batch = res.batch;
        await this.getSlots(batchId);
        this.showError = false;
      } else {
        this.showError = true;
        this.errorMessage = res.message;
      }
    } catch (err) {
      console.error(err);
    } finally {
      this.slotsLoader = false;
    }
  }

  private async getSlots(batchId: string): Promise<void> {
    this.slotsLoader = true;
    const id = parseInt(batchId);

    try {
      const res: GetSlots = await firstValueFrom(
        this.studentSelectionService.getBatchTrialSlots(id),
      );

      if (res.success && res.slots) {
        this.batchSlots = res.slots;
        this.showError = false;
      } else {
        this.showError = true;
        this.batchSlots = [];
      }
    } catch (err) {
      console.error(err);
    } finally {
      this.slotsLoader = false;
    }
  }

  public navigateToTrialDetails() {
    const batchId = this.sessionService.getBatchId();
    const enrollAnswer = this.sessionService.getEnrollData();
    const impersonationId = this.sessionService.getStudentSelectionId();
    if (enrollAnswer && impersonationId && batchId) {
      const enrollUserAnswers = JSON.parse(enrollAnswer);
      this.postTrailAnswers(enrollUserAnswers, impersonationId, batchId);
    }
  }

  private async postTrailAnswers(
    userAnswers: EnrollDetail,
    impersonation: string,
    batchId: string,
  ) {
    this.slotsLoader = true;
    const id = parseInt(batchId);
    try {
      const postBody = {
        classId: this.latestBatchId,
        enrollmentAnswers: userAnswers,
      };
      const response: EnrollAnswers = await firstValueFrom(
        this.studentSelectionService.postTrialAnswers(
          id,
          postBody,
          impersonation,
        ),
      );
      if (response?.success) {
        this.router.navigate(['trial-details', response?.responseData?.id]);
      } else {
        this.snackBar.open(
          this.translate.instant(`TRAILCLASS.${response.message}`),
          this.translate.instant('OK'),
          { duration: 5000 },
        );
      }
      this.slotsLoader = false;
    } catch (error) {
      console.log(error);
    }
  }

  public getSlotId(id: number) {
    this.latestBatchId = id;
  }

  public navigateToSelection() {
    this.router.navigateByUrl('/student-selection');
  }

  public setPageTitle(): void {
    const title = this.translate.instant('TRAILCLASS.choose_time_slot');
    this.commonService.updateHeader({ title: title });
  }

  public ngOnDestroy() {
    if (this.getStudentDetailsSub) {
      this.getStudentDetailsSub.unsubscribe();
    }
    if (this.trailDetailsSub) this.trailDetailsSub.unsubscribe();
  }
}
