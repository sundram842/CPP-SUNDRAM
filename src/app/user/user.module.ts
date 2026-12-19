import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { SharedModule } from '../shared/shared.module';
import { StudentSelectionComponent } from './components/student-selection/student-selection.component';
import { StudentSelectionCardComponent } from './components/student-selection-card/student-selection-card.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { PasswordDialogComponent } from './components/password-dialog/password-dialog.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';
import { WaitlistPopupComponent } from './components/waitlist-popup/waitlist-popup.component';
import { AddMemberComponent } from './components/add-member/add-member.component';
import { SurveySharedModule } from '../customize-survey/survey-shared.module';
import { SurveyModule } from 'survey-angular-ui';

import { MemberBasicDetailsComponent } from '../global/components/member-basic-details/member-basic-details.component';
import { EnrollStudentComponent } from './components/enroll-student/enroll-student.component';
import { MembersListComponent } from '../global/components/members-list/members-list.component';
import { SlotSelectionCardComponent } from './components/slot-selection-card/slot-selection-card.component';
import { SlotSelectionComponent } from './components/slot-selection/slot-selection.component';
import { EnrollClassPopupComponent } from './components/enroll-class-popup/enroll-class-popup.component';
import { EnrollAdressComponent } from './components/enroll-address/enroll-address.component';
import { TrialJoinedComponent } from './components/trial-joined/trial-joined.component';
import { CommonService } from '../global/shared/data-providers/common.service';

@NgModule({
  declarations: [
    StudentSelectionComponent,
    StudentSelectionCardComponent,
    UserProfileComponent,
    PasswordDialogComponent,
    WaitlistPopupComponent,
    AddMemberComponent,
    EnrollStudentComponent,
    SlotSelectionCardComponent,
    SlotSelectionComponent,
    EnrollClassPopupComponent,
    EnrollAdressComponent,
    TrialJoinedComponent,
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    SharedModule,
    ChangePasswordComponent,
    SurveySharedModule,
    SurveyModule,
    MemberBasicDetailsComponent,
    MembersListComponent,
  ],
  providers: [CommonService],
})
export class UserModule {}
