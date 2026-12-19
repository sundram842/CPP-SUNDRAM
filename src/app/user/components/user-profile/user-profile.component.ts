import { Component, ViewChild } from '@angular/core';
import { User } from '../../models/eligible-user';
import {
  GetUserProfileData,
  StudentSelectionService,
  VerifyEmailResponse,
} from '../../data-providers/student-selection.service';
import { MatDialog } from '@angular/material/dialog';
import { InvitePopupComponent } from '../invite-popup/invite-popup.component';
import { PasswordFormContext } from '../../models/change-password-constants';
import { PasswordDialogComponent } from '../password-dialog/password-dialog.component';
import { MemberContext } from 'src/app/dashboard/models/appointment-constant';
import {
  MemberBasicInfo,
  SettingsEnum,
} from 'src/app/global/models/global-constants';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import { AddMemberComponent } from '../add-member/add-member.component';
import { EditMemberComponent } from 'src/app/global/components/edit-member/edit-member.component';
import { MemberService } from 'src/app/global/services/members/member.service';
import { Subscription } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ResponsiveChangePasswordComponent } from '../responsive-change-password/responsive-change-password.component';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { MemberBasicDetailsComponent } from 'src/app/global/components/member-basic-details/member-basic-details.component';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import {
  SettingResponse,
  SettingService,
} from 'src/app/global/services/setting.service';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss'],
})
export class UserProfileComponent {
  pageContext = PasswordFormContext;

  public user?: User;

  public showError?: boolean;

  public errorMessage?: string;

  public userLoading?: boolean;

  public id!: string;

  private getAdminPermissionSub?: Subscription;

  @ViewChild(MemberBasicDetailsComponent)
  childComponent!: MemberBasicDetailsComponent;

  private verifyEmailSub!: Subscription;

  public detailContext: MemberBasicInfo = MemberBasicInfo.PROFILE;

  public memberContext: MemberContext = MemberContext.MEMBERS_LIST;

  public timeLeft?: string = '';

  public selectedTab: number = 0;

  public isShowReferral?: boolean;

  public memberAdded: boolean = false;

  constructor(
    private readonly userService: StudentSelectionService,
    private readonly dialog: MatDialog,
    private router: Router,
    private translate: TranslateService,
    private commonService: CommonService,
    private memberService: MemberService,
    private snackBar: MatSnackBar,
    public sessionService: SessionService,
    private readonly settingService: SettingService,
  ) {}

  public ngOnInit() {
    this.getUserProfile();
    this.setPageTitle();
    this.getTimer();
    this.getAdminPermission();
  }

  public getAdminPermission() {
    this.getAdminPermissionSub = this.settingService
      .getSettingDetails(SettingsEnum.SHOWREFFERAL)
      .subscribe({
        next: (res: SettingResponse) => {
          if (res?.success) {
            this.isShowReferral = res?.status;
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('GLOBAL.OK'),
              { duration: 5000 },
            );
          }
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public setPageTitle(): void {
    const title = this.translate.instant('HEADER.MY_PROFILE');
    this.commonService.updateHeader({ title: title });
  }

  public getTimer(): void {
    this.sessionService.getTimer().subscribe((res) => {
      this.timeLeft = res;
    });
  }

  public getUserProfile(): void {
    this.userLoading = true;
    this.verifyEmailSub = this.userService
      .getUserProfile()
      .subscribe((res: GetUserProfileData) => {
        if (res.success && res.user) {
          this.showError = false;
          this.user = res.user;
          this.id = this.user.id;
        } else {
          this.showError = true;
          this.errorMessage = res.message;
          this.user = undefined;
        }
        this.userLoading = false;
      });
  }

  public navigateBack() {
    this.router.navigate(['/dashboard']);
  }

  public openAddMemberDialog() {
    this.dialog
      .open(AddMemberComponent, {
        width: '650px',
        panelClass: this.isShowReferral
          ? ['fullscreenpopup', 'addStudentPopup']
          : ['addStudentPopupNew'],
        data: this.isShowReferral,
        disableClose: true,
      })
      .afterClosed()
      .subscribe((data: boolean) => {
        this.memberAdded = data;
      });
  }

  public inviteMember(): void {
    this.dialog.open(InvitePopupComponent, {
      width: '500px',
      panelClass: ['custommodal', 'invitePopupModal'],
      disableClose: true,
    });
  }

  public editMemberPopup() {
    this.dialog
      .open(EditMemberComponent, {
        width: '600px',
        panelClass: ['custommodal', 'editMemberPopup'],
        data: { id: this.id, editProfileDetails: true },
      })
      .afterClosed()
      .subscribe((val) => {
        if (val) {
          this.getUserProfile();
          this.childComponent.getMemberDetails();
          this.memberService.updateHeaderData();
        }
      });
  }

  public changePassword() {
    this.dialog.open(PasswordDialogComponent, {
      width: '500px',
      panelClass: ['custommodal', 'changePasswordPopup'],
      disableClose: true,
    });
  }

  public changePasswordSec() {
    this.dialog.open(ResponsiveChangePasswordComponent, {
      width: '500px',
      panelClass: ['custommodal', 'changePasswordSecPopup'],
      disableClose: false,
    });
  }

  public verifyEmail() {
    this.verifyEmailSub = this.userService.verifyEmail().subscribe({
      next: (res: VerifyEmailResponse) => {
        if (res.success) {
          this.sessionService.setTimer(600);
          this.getUserProfile();
          this.snackBar.open(
            this.translate.instant('USER.EMAIL_VERIFICATION'),
            this.translate.instant('GLOBAL.OK'),
            { duration: 5000 },
          );
        } else {
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('GLOBAL.OK'),
            { duration: 5000 },
          );
        }
      },
      error(err) {
        console.log(err);
      },
    });
  }

  public receivedData(data: boolean) {
    if (data) {
      this.getUserProfile();
    }
  }

  public onTabChange(event: MatTabChangeEvent) {
    this.selectedTab = event.index;
  }

  public isLongText(text: string): boolean {
    return text.length > 35;
  }

  ngOnDestroy() {
    if (this.verifyEmailSub) {
      this.verifyEmailSub.unsubscribe();
    }
    if (this.getAdminPermissionSub) {
      this.getAdminPermissionSub.unsubscribe();
    }
  }
}
