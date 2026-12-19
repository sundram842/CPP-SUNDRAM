import { Component, Inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { MemberAppointmentListComponent } from '../member-appointment-list/member-appointment-list.component';
import { InvitePopupComponent } from 'src/app/user/components/invite-popup/invite-popup.component';
import { MemberBasicDetailsComponent } from '../member-basic-details/member-basic-details.component';
import { MemberBasicInfo, SettingsEnum } from '../../models/global-constants';
import { User } from 'src/app/user/models/eligible-user';
import { SharedModule } from 'src/app/shared/shared.module';
import { EditMemberComponent } from '../edit-member/edit-member.component';
import { MemberService } from '../../services/members/member.service';
import { RewardComponent } from '../reward/reward.component';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { RewardTransactionComponent } from '../reward-transaction/reward-transaction.component';
import { EnrollAdressComponent } from 'src/app/user/components/enroll-address/enroll-address.component';
import {
  SettingResponse,
  SettingService,
} from '../../services/setting.service';
import { Subscription } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
const mediaQuery = '(max-width: 540px)';
export interface PeriodicElement {
  name: string;
  mobile: string;
  email: string;
  address: string;
}

@Component({
  selector: 'app-member-detail',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    MemberAppointmentListComponent,
    MemberBasicDetailsComponent,
    SharedModule,
    RewardComponent,
    RewardTransactionComponent,
  ],
  templateUrl: './member-detail.component.html',
  styleUrls: ['./member-detail.component.scss'],
})
export class MemberDetailComponent {
  displayedColumns: string[] = [
    'name',
    'mobile',
    'email',
    'address',
    'actions',
  ];

  public isSmallScreen = false;

  public memberInfo!: User;

  public detailContext: MemberBasicInfo = MemberBasicInfo.MEMBER_DETAILS;

  @ViewChild(MemberBasicDetailsComponent)
  childComponent!: MemberBasicDetailsComponent;

  public isCallMemberDetails: boolean = false;

  public selectedTab: number = 0;

  public pendingOnboarding: boolean = false;

  private getAdminPermissionSub?: Subscription;

  public isShowReferral?: boolean;

  constructor(
    private dialog: MatDialog,
    private dialogRef: MatDialogRef<MemberDetailComponent>,
    private breakpointObserver: BreakpointObserver,
    private memberService: MemberService,
    @Inject(MAT_DIALOG_DATA) public id: string,
    private readonly settingService: SettingService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {}

  ngOnInit(): void {
    this.getAdminPermission();
    this.breakpointObserver.observe([mediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
  }

  private getAdminPermission() {
    this.getAdminPermissionSub = this.settingService
      .getSettingDetails(SettingsEnum.SHOWREFFERAL)
      .subscribe({
        next: (res: SettingResponse) => {
          if (res?.success) {
            this.isShowReferral = res?.status;
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public inviteMember(id: string): void {
    this.dialog.open(InvitePopupComponent, {
      width: '500px',
      panelClass: ['custommodal', 'invitePopupModal'],
      data: id,
      disableClose: true,
    });
  }

  public editMember(): void {
    this.dialog
      .open(EditMemberComponent, {
        width: '600px',
        panelClass: ['custommodal', 'editMemberPopup'],
        data: { id: this.id, editProfileDetails: false },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((val: boolean) => {
        if (val) {
          this.childComponent.getMemberDetails();
          this.memberService.updateHeaderData();
          this.isCallMemberDetails = true;
        }
      });
  }

  public onTabChange(event: MatTabChangeEvent) {
    this.selectedTab = event.index;
  }

  public onboardingDetails(id: string) {
    this.dialog
      .open(EnrollAdressComponent, {
        width: '700px',
        panelClass: ['custommodal', 'customSurveyAddressPopup'],
        data: {
          memberId: id,
        },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((data: boolean) => {
        if (data) {
          this.childComponent.getMemberDetails();
        }
      });
  }

  public getMemberInfo(appointmentLengthFromList: User) {
    this.memberInfo = appointmentLengthFromList;
    this.pendingOnboarding = !!appointmentLengthFromList.pendingOnboarding;
  }

  public isLongText(text: string): boolean {
    return text.length > 35;
  }
}
