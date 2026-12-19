import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  GetEligibleUsersData,
  GetUserProfileData,
  StudentSelectionService,
} from '../../data-providers/student-selection.service';
import { UserEligibility } from '../../models/eligible-user';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BatchResponse,
  BatchService,
} from 'src/app/batch/data-providers/batch.service';
import { Batch } from 'src/app/batch/models/batch';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { StudentSelectionCardComponent } from '../student-selection-card/student-selection-card.component';
import { Subscription } from 'rxjs';
import { WaitlistPopupComponent } from '../waitlist-popup/waitlist-popup.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { AddMemberComponent } from '../add-member/add-member.component';
import { EnrollStudentComponent } from '../enroll-student/enroll-student.component';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import { Context } from '../../models/change-password-constants';
import {
  SettingResponse,
  SettingService,
} from 'src/app/global/services/setting.service';
import { SettingsEnum } from 'src/app/global/models/global-constants';
import { ErrorConstants } from 'src/app/batch/models/batch-constants';
@Component({
  selector: 'app-student-selection',
  templateUrl: './student-selection.component.html',
  styleUrls: ['./student-selection.component.scss'],
})
export class StudentSelectionComponent {
  @ViewChild(StudentSelectionCardComponent)
  studentSelectionCardComponent?: StudentSelectionCardComponent;

  public eligibleUsers?: UserEligibility[];

  private eligibleSub!: Subscription;

  private getAdminPermissionSub?: Subscription;

  public eligibleUsersLoader?: boolean;

  public showError?: boolean;

  public errorMessage?: string;

  public batch?: Batch;

  public isDisabledButton: boolean = true;

  private studentId?: string;

  public latestSelectedId?: string;

  public selectedId?: string | null;

  public planId!: string;

  public bookTrailStatus?: boolean;

  public selectedUser?: UserEligibility | undefined | null;

  private context = Context;

  condition: boolean = false; // for appending dynamic panel calass in addmember popup.

  @Input({ required: false }) includedUserIds?: number[];

  @Input({ required: false }) excludedUserIds?: number[];

  constructor(
    private el: ElementRef,
    private dialog: MatDialog,
    private studentSelectionService: StudentSelectionService,
    private readonly router: Router,
    private readonly batchService: BatchService,
    private readonly sessionService: SessionService,
    private readonly snackBar: MatSnackBar,
    private readonly translate: TranslateService,
    private commonService: CommonService,
    private activatedRoute: ActivatedRoute,
    private readonly settingService: SettingService,
  ) {}

  ngOnInit() {
    this.processQueryParams();
    const trailStatus = this.sessionService.getBookTrail();
    this.bookTrailStatus = trailStatus === 'true' ? true : false;
    this.getBatchDeatilsAndUsers();
    this.studentSelectionService.dialogClosed.subscribe(() => {
      this.getBatchDeatilsAndUsers();
    });
    this.selectedId = this.sessionService.getStudentSelectionId();
    this.openEnrollment();
  }

  public getBatchDeatilsAndUsers() {
    const batchId = this.sessionService.getBatchId();
    const plan = this.sessionService.getPlan();
    this.planId = plan ? JSON.parse(plan).id : '';
    if (batchId) {
      this.getBatchDetails(batchId);
    } else {
      const location = this.sessionService.getLocation();
      if (location) {
        this.router.navigate([`/classes/${location}`]);
      } else {
        this.router.navigate(['/locations']);
      }
    }
    this.setPageTitle();
  }

  private processQueryParams() {
    this.activatedRoute.queryParams.subscribe((params) => {
      let studentId = params['student-id'];
      if (studentId) {
        // Trim any extraneous whitespace or characters and remove trailing single quote
        this.studentId = studentId.trim().replace(/'$/, '');
      }
      if (this.studentId) {
        this.sessionService.setStudentSelectionId(this.studentId);
      }
    });
  }

  public setPageTitle(): void {
    const title = this.translate.instant('STUDENT_SELECTION.SELECT_STUDENT');
    this.commonService.updateHeader({ title: title });
  }

  private getEligibleusers(batchId: string, context: string) {
    this.eligibleUsersLoader = true;
    const id = parseInt(batchId);
    this.eligibleSub = this.studentSelectionService
      .getEligibleUsers(
        id,
        this.planId,
        context,
        this.includedUserIds,
        this.excludedUserIds,
      )
      .subscribe({
        next: (res: GetEligibleUsersData) => {
          if (res?.success && res?.user) {
            this.eligibleUsers = res?.user;
            this.showError = false;
          } else {
            this.showError = true;
            this.eligibleUsers = [];
            this.errorMessage = res.message;
          }
          this.eligibleUsersLoader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private getBatchDetails(batchId: string): void {
    this.eligibleUsersLoader = true;
    const id = parseInt(batchId);
    this.eligibleSub = this.batchService.getBatchDetails(id).subscribe({
      next: (res: BatchResponse) => {
        if (res.success && res.batch) {
          this.batch = res.batch;
          if (this.batch.waitList) {
            this.getEligibleusers(batchId, this.context.WAITLIST_ENROLLMENT);
          } else if (this.bookTrailStatus) {
            this.getEligibleusers(batchId, this.context.TRIAL_ENROLLMENT);
          } else {
            this.getEligibleusers(batchId, this.context.BATCH_ENROLLMENT);
          }

          this.showError = false;
        } else if (
          res?.message === ErrorConstants.CONST_ERROR_BATCH_VISIBILITY
        ) {
          this.navigateToBatches();
          this.snackBar.open(
            this.translate.instant(
              'BATCH.BATCH_CLASS_VISIBILITY_ERROR_MESSAGE',
            ),

            this.translate.instant('OK'),
            { duration: 5000 },
          );
        } else {
          this.showError = true;
          this.errorMessage = this.translate.instant('GLOBAL.ERROR');
        }
      },
      error(err) {
        console.log(err);
      },
    });
  }

  public selectedMember(event: UserEligibility) {
    if (!event?.eligible) {
      this.isDisabledButton = true;
    } else {
      this.isDisabledButton = !event;
      this.selectedUser = event;
      this.sessionService.removeEnrollData();
      this.getEnrollmentAnswers();
    }
  }

  public ngOnDestroy() {
    if (this.eligibleSub) {
      this.eligibleSub.unsubscribe();
    }
    if (this.getAdminPermissionSub) {
      this.getAdminPermissionSub.unsubscribe();
    }
  }

  public getStudentId(event: string) {
    this.studentId = event;
    this.latestSelectedId = event;
  }

  public enroll() {
    if (this.studentId) {
      this.sessionService.setCustomer(this.studentId);
    }
    if (this.batch && this.batch.waitList) {
      this.joinWaitList();
    } else {
      // have to open popup for enroll student and followed by checkout page
      // this.router.navigate(['/checkout'])
      // this.openEnrollStudentDailog();
      this.router.navigate(['/checkout']);
    }
  }

  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  openEnrollment() {
    this.activatedRoute.queryParamMap.subscribe((pram) => {
      const studentId = pram.get('studentId');
      if (studentId !== null) {
        this.studentId = this.studentId ? this.studentId : studentId;
        this.enroll();
      }
    });
  }

  public navigate() {
    if (this.bookTrailStatus) {
      if (this.studentId) {
        this.sessionService.setCustomer(this.studentId);
      }
      // this.openEnrollStudentDailog();
      this.router.navigateByUrl('/slot-selection');
    } else {
      this.router.navigateByUrl('/checkout');
    }
  }

  public getEnrollmentAnswers(): boolean {
    const data = this.sessionService.getEnrollData();
    if (data) {
      return true;
    } else {
      return false;
    }
  }

  public get isButtonEnabled(): boolean {
    this.selectedId = this.sessionService.getStudentSelectionId();
    if (this.selectedUser || this.selectedId) {
      return false;
    } else {
      return true;
    }
  }

  private joinWaitList() {
    const batchId = this.sessionService.getBatchId();
    if (batchId && this.selectedUser?.id)
      this.studentSelectionService
        .joinWaitlist(batchId, this.selectedUser?.id)
        .subscribe((res: GetUserProfileData) => {
          if (res.success) {
            this.openWaitListDailog();
            this.sessionService.removestudentSelectionId();
          } else {
            if (res?.message) {
              this.openSnackBar(
                this.translate.instant(`STUDENT_SELECTION.${res.message}`),
              );
            }
          }
        });
  }

  private openEnrollStudentDailog() {
    const enrollStudentDialogRef: MatDialogRef<EnrollStudentComponent> =
      this.dialog.open(EnrollStudentComponent, {
        width: '950px',
        panelClass: ['fullscreenpopup', 'enrollStudentPopup'],
        disableClose: true,
        data: {
          batchId: this.sessionService.getBatchId(),
          studentId: this.studentId,
          trailStatus: this.bookTrailStatus,
          studentName: this.selectedUser?.displayName,
        },
      });

    enrollStudentDialogRef.afterClosed().subscribe((response) => {
      if (response) {
        if (this.bookTrailStatus) {
          this.router.navigateByUrl('/slot-selection');
        } else {
          this.router.navigateByUrl('/checkout');
        }
      } else {
        const batchId = this.sessionService.getBatchId();
        if (batchId) this.getBatchDetails(batchId);
      }
    });
  }

  private openWaitListDailog(): void {
    this.dialog
      .open(WaitlistPopupComponent, {
        width: '400px',
        panelClass: ['custommodal', 'waitlistpopup'],
        disableClose: true,
        data: {
          user: this.selectedUser,
          batch: this.batch,
        },
      })
      .afterClosed()
      .subscribe((data) => {
        if (data) {
          this.getEligibleusers(
            String(this.batch?.id),
            this.context.WAITLIST_ENROLLMENT,
          );
          if (this.selectedUser) {
            this.selectedUser = null;
          }
          // this.isDisabledButton = true;
        }
      });
  }

  public openSnackBar(msg: string, duration: number = 5000) {
    if (msg)
      this.snackBar.open(msg, this.translate.instant('GLOBAL.OK'), {
        duration: duration,
      });
  }

  public backNavigation() {
    this.sessionService.removeBookTrail();
    const slug = this.sessionService.getSlug();
    if (slug) {
      this.router.navigateByUrl('/classes/view/' + this.batch?.id);
    } else {
      this.router.navigateByUrl('/locations');
    }
  }

  public getAminPermission() {
    this.eligibleUsersLoader = true;
    this.getAdminPermissionSub = this.settingService
      .getSettingDetails(SettingsEnum.SHOWREFFERAL)
      .subscribe({
        next: (res: SettingResponse) => {
          if (res?.success) {
            this.addStudent(res?.status ?? true);
          } else {
            this.openSnackBar(this.translate.instant('GLOBAL.ERROR'));
          }
          this.eligibleUsersLoader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private addStudent(isReferralCode: boolean) {
    this.dialog
      .open(AddMemberComponent, {
        width: '650px',
        panelClass: isReferralCode
          ? ['fullscreenpopup', 'addStudentPopup']
          : ['addStudentPopupNew'],
        disableClose: true,
        data: isReferralCode,
      })
      .afterClosed()
      .subscribe((data) => {
        if (data) {
          const batchId = this.sessionService.getBatchId();
          if (batchId) {
            this.getEligibleusers(batchId, this.context.BATCH_ENROLLMENT);
          } else {
            const location = this.sessionService.getLocation();
            if (location) {
              this.router.navigate([`/classes/${location}`]);
            } else {
              this.router.navigate(['/locations']);
            }
          }
        }
      });
  }

  public refreshStudentCards(data: boolean) {
    if (data) {
      this.getBatchDeatilsAndUsers();
    }
  }

  public navigateToBatches(): void {
    const location = localStorage.getItem('slug');
    this.router.navigateByUrl('/classes/' + location);
  }
}
