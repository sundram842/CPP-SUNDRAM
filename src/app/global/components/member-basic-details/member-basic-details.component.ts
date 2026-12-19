import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BasicDetailsComponent } from '../basic-details/basic-details.component';
import { MemberBasicInfo } from '../../models/global-constants';
import { MemberService } from '../../services/members/member.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/user/models/eligible-user';
import { GetUserProfileData } from 'src/app/user/data-providers/student-selection.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-member-basic-details',
  standalone: true,
  imports: [CommonModule, BasicDetailsComponent, SharedModule],
  templateUrl: './member-basic-details.component.html',
  styleUrls: ['./member-basic-details.component.scss'],
})
export class MemberBasicDetailsComponent {
  public memberDetailLoading: boolean = false;

  private getMemberDetailSub!: Subscription;

  private getMemberDetailForProfileSub!: Subscription;

  public showError: boolean = false;

  public memberProfileContext = MemberBasicInfo;

  public errorMessage?: string;

  public email?: string;

  public mobile?: string;

  public memberDetail?: User;

  public currentTab?: number;

  @Input({ required: true }) impersonationId!: string;

  @Input({ required: true }) detailContext!: MemberBasicInfo;

  @Input({ required: false }) selectedTab?: number;

  @Output() memberInfo = new EventEmitter<User>();

  constructor(
    private memberService: MemberService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {}

  public ngOnChanges() {
    this.currentTab = this.selectedTab;
    if (
      this.currentTab === 0 &&
      this.detailContext === MemberBasicInfo.MEMBER_DETAILS
    ) {
      this.getMemberDetails();
    } else if (
      this.currentTab === 0 &&
      this.detailContext === MemberBasicInfo.PROFILE
    ) {
      this.getMemberDetailsForProfile();
    }
  }

  public getMemberDetails(): void {
    this.memberDetailLoading = true;
    this.getMemberDetailSub = this.memberService
      .getMemberDetail(this.impersonationId)
      .subscribe({
        next: (res: GetUserProfileData) => {
          if (res?.success && res?.user) {
            this.showError = false;
            this.memberDetail = res?.user;
            this.sendAppointmentLengthToDashlet(this.memberDetail);
            this.email = this.memberDetail.maskedEmail;
            this.mobile = this.memberDetail.maskedContactNumber;
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
            this.errorMessage = res.message;
          }
          this.memberDetailLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private getMemberDetailsForProfile(): void {
    this.memberDetailLoading = true;
    this.getMemberDetailForProfileSub = this.memberService
      .getMemberDetailForProfile(this.impersonationId)
      .subscribe({
        next: (res: GetUserProfileData) => {
          if (res?.success && res?.user) {
            this.showError = false;
            this.memberDetail = res?.user;
            this.email = this.memberDetail.maskedEmail;
            this.mobile = this.memberDetail.maskedContactNumber;
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
            this.errorMessage = res.message;
          }
          this.memberDetailLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  sendAppointmentLengthToDashlet(memberInfo: User) {
    //this.appointmentLength= this.appointmentData?.length;
    this.memberInfo.emit(memberInfo);
  }

  public ngOnDestroy() {
    if (this.getMemberDetailSub) {
      this.getMemberDetailSub.unsubscribe();
    }
    if (this.getMemberDetailForProfileSub) {
      this.getMemberDetailForProfileSub.unsubscribe();
    }
  }

  public getUpdatedUserProfile(event: boolean) {
    if (event) {
      this.getMemberDetailsForProfile();
    }
  }
}
