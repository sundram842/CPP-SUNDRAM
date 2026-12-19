import { Component, OnDestroy } from '@angular/core';
import { Batch } from '../../models/batch';
import { BatchService } from '../../data-providers/batch.service';
import { ActivatedRoute, Router } from '@angular/router';
import { EligibilityCriteria } from '../../models/eligibility-criteria';
import {
  Eligibility,
  ErrorConstants,
  Tittle,
  eligibilityCriteria,
} from '../../models/batch-constants';
import {
  ScreenSize,
  ScreenSizeService,
} from 'src/app/global/services/screen-size/screen-size.service';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import { TranslateService } from '@ngx-translate/core';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { Plan } from '../../models/plan';
import { environment } from '../../../../environments/environment';
import {
  GetUserProfileData,
  StudentSelectionService,
  VerifyEmailResponse,
} from 'src/app/user/data-providers/student-selection.service';
import { User } from 'src/app/user/models/eligible-user';
import { Subscription, firstValueFrom } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EnrollStudentComponent } from 'src/app/user/components/enroll-student/enroll-student.component';
import { MatDialog } from '@angular/material/dialog';
import { MemberService } from 'src/app/global/services/members/member.service';
@Component({
  selector: 'app-batch-view',
  templateUrl: './batch-view.component.html',
  styleUrls: ['./batch-view.component.scss'],
})
export class BatchViewComponent implements OnDestroy {
  public batchId?: number;

  public sellIconImg = environment.sellIconImg;

  public eligibility: typeof Eligibility = Eligibility;

  public eligibilityCriteria: EligibilityCriteria[] = eligibilityCriteria;

  public batch?: Batch;

  public showError?: boolean;

  public errorMessage?: string;

  public batchLoading?: boolean;

  public isPanelOpen: boolean[] = [];

  public locationFullName?: string;

  public docElement!: HTMLElement;

  public size?: string;

  public screenSize: typeof ScreenSize = ScreenSize;

  public memberDetails?: User;

  public googleMapsUrl?: string;

  public tittle!: string;

  private verifyEmailSub!: Subscription;

  public timeLeft?: string | boolean;

  public studentId?: string;

  public studentName?: string;

  private getMemberDetailSub!: Subscription;

  private isStudentIdValid!: boolean;

  constructor(
    private readonly batchService: BatchService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
    private screenSizeService: ScreenSizeService,
    private readonly commonService: CommonService,
    private readonly translate: TranslateService,
    private sessionService: SessionService,
    private readonly userService: StudentSelectionService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private memberService: MemberService,
  ) {
    this.setPageTitle();
  }

  ngOnInit() {
    this.tittle = Tittle.CURRENT_TERM;
    this.screenSizeService.handleObservable().subscribe((x) => {
      this.size = ScreenSize[x];
    });
    this.activatedRoute.params.subscribe((params) => {
      this.batchId = params.batchId;
      this.sessionService.setBatchId(String(this.batchId));
    });
    this.processQueryParams();

    if (this.batchId) {
      this.getBatchDetails(this.batchId);
    }
    this.docElement = document.querySelector('body') as HTMLElement;
    this.docElement.style.backgroundColor = 'var(--color1)';
    this.getUserProfile();
  }

  public setPageTitle(): void {
    const title = this.translate.instant('GLOBAL.CLASS_DETAIL_HEADER');
    this.commonService.updateHeader({ title: title });
  }

  public checkOut() {
    this.router.navigateByUrl('/student-selection');
  }

  private getBatchDetails(id: number): void {
    this.batchLoading = true;
    this.batchService.getBatchDetails(id).subscribe((res) => {
      if (res.success && res.batch) {
        this.showError = false;
        this.batch = res.batch;
        if (this.batch.location?.latitude && this.batch.location?.longitude) {
          this.googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${this.batch.location?.latitude},${this.batch.location?.longitude}`;
        }
        this.getBatchPlans(id);
      } else if (res?.message === ErrorConstants.CONST_ERROR_BATCH_VISIBILITY) {
        this.navigateToBatches();
        this.snackBar.open(
          this.translate.instant('BATCH.BATCH_CLASS_VISIBILITY_ERROR_MESSAGE'),
          this.translate.instant('OK'),
          { duration: 5000 },
        );
      } else {
        this.showError = true;
        this.errorMessage = this.translate.instant('GLOBAL.ERROR');
      }
    });
  }

  private processQueryParams() {
    this.activatedRoute.queryParams.subscribe((params) => {
      let studentId = params['student-id'];
      if (studentId) {
        // Trim any extra whitespace or characters and remove trailing single quote
        this.studentId = studentId.trim().replace(/'$/, '');
      }
      if (this.studentId) {
        this.getMemberDetails(this.studentId);
        this.sessionService.setStudentSelectionId(this.studentId);
      }
    });
  }

  private getBatchPlans(id: number): void {
    this.batchService.getBatchPlans(id).subscribe((response) => {
      if (response.success && this.batch?.plans) {
        this.showError = false;
        this.batch.plans = response.plan;
      } else {
        this.showError = true;
        this.errorMessage = response.message;
      }
      this.batchLoading = false;
    });
  }

  public async getUserProfile(): Promise<void> {
    const res: GetUserProfileData = await firstValueFrom(
      this.userService.getUserProfile(),
    );

    if (res.success && res.user) {
      this.memberDetails = res.user;
    } else {
      this.memberDetails = undefined;
    }
  }

  public verifyEmail() {
    this.batchLoading = true;
    this.verifyEmailSub = this.userService.verifyEmail().subscribe({
      next: (res: VerifyEmailResponse) => {
        if (res.success) {
          this.getUserProfile();
          this.setTimer(600);
          this.snackBar.open(
            this.translate.instant('USER.EMAIL_VERIFICATION'),
            this.translate.instant('GLOBAL.OK'),
            { duration: 5000 },
          );
        } else {
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
        }
        this.batchLoading = false;
      },
      error(err) {
        console.log(err);
      },
    });
  }

  private setTimer(totalTime: number) {
    this.timeLeft = this.formatTime(totalTime);
    const timer = setInterval(() => {
      if (totalTime > 0) {
        totalTime--;
        this.timeLeft = this.formatTime(totalTime);
      } else {
        this.timeLeft = false;
        clearInterval(timer);
      }
    }, 1000);
  }

  private formatTime(totalTime: number): string {
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
      2,
      '0',
    )}`;
  }

  public navigateToBatches(): void {
    const location = localStorage.getItem('slug');
    this.router.navigateByUrl('/classes/' + location);
    // this.location.back();
  }

  // public hasApplicableOffers(): boolean {
  //   return this.batch &&
  //   this.batch?.plans?.length &&
  //   this.batch?.plans?.some((plan) => !plan.default)
  //     ? true
  //     : false;
  // }
  public hasApplicableOffers(): boolean {
    return (
      !!this.batch &&
      Array.isArray(this.batch?.plans) &&
      this.batch.plans.some((plan) => !plan.default)
    );
  }

  public getDirection(): void {
    window.open(this.googleMapsUrl, '_blank');
  }

  private navigateToStudentSelection() {
    this.activatedRoute.queryParamMap.subscribe((pram) => {
      const studentId = pram.get('studentId');
      if (studentId !== null) {
        this.studentId = this.studentId ? this.studentId : studentId;
      }
    });
    const path = '/student-selection';
    this.router.navigate([path], {
      queryParams: this.studentId ? { studentId: this.studentId } : {},
    });
  }

  checkout(plan: Plan): void {
    console.log(this.isStudentIdValid);
    if (this.studentId && this.isStudentIdValid) {
      this.openEnrollStudentDailog();
    }
    localStorage.setItem('batchId', String(this.batchId));
    localStorage.setItem('plan', JSON.stringify(plan));
    this.sessionService.removeBookTrail();
    this.sessionService.removestudentSelectionId();
    this.navigateToStudentSelection();
    // this.router.navigateByUrl('/student-selection');
  }

  private openEnrollStudentDailog() {
    this.dialog.open(EnrollStudentComponent, {
      width: '950px',
      panelClass: ['fullscreenpopup', 'enrollStudentPopup'],
      disableClose: true,
      data: {
        batchId: this.sessionService.getBatchId(),
        studentId: this.studentId,
        trailStatus: false,
        studentName: this.studentName,
      },
    });
  }

  navigateToMyProfile(): void {
    this.router.navigateByUrl('/profile');
  }

  checkoutToBookTrailClass(): void {
    this.sessionService.setBookTrail(true);
    this.sessionService.removestudentSelectionId();
    this.navigateToStudentSelection();
    //this.router.navigate(['/student-selection']);
  }

  public initializePanelStates() {
    this.isPanelOpen = Array(this.batch?.plans?.length).fill(false);
  }

  public onPanelOpened(index: number) {
    this.isPanelOpen[index] = true;
  }

  public onPanelClosed(index: number) {
    this.isPanelOpen[index] = false;
  }

  public navigateSelection() {
    this.sessionService.removestudentSelectionId();
    this.navigateToStudentSelection();
    //this.router.navigate(['/student-selection']);
  }

  public getMemberDetails(studentId: string): void {
    //this.memberDetailLoading = true;
    this.getMemberDetailSub = this.memberService
      .getMemberDetail(studentId)
      .subscribe({
        next: (res: GetUserProfileData) => {
          if (res?.success && res?.user) {
            this.showError = false;
            this.isStudentIdValid = true;
            this.studentName = res.user.displayName;
          } else {
            this.isStudentIdValid = false;
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
            this.errorMessage = res.message;
          }
          //this.memberDetailLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  ngOnDestroy() {
    this.docElement.style.backgroundColor = '';
    if (this.verifyEmailSub) {
      this.verifyEmailSub.unsubscribe();
    }
    if (this.getMemberDetailSub) {
      this.getMemberDetailSub.unsubscribe();
    }
  }
}
