import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MemberService } from 'src/app/global/services/members/member.service';
@Component({
  selector: 'app-enroll-class-popup',
  templateUrl: './enroll-class-popup.component.html',
  styleUrls: ['./enroll-class-popup.component.scss'],
})
export class EnrollClassPopupComponent {
  public displaySkipOnboarding!: boolean;

  constructor(
    private matDialogRef: MatDialogRef<EnrollClassPopupComponent>,
    private memberService: MemberService,
    @Inject(MAT_DIALOG_DATA) public data: boolean,
  ) {}

  ngOninit() {
    this.displaySkipOnboarding = this.data;
  }

  public onBoarding() {
    this.matDialogRef.close(true);
  }

  public skip() {
    this.matDialogRef.close();
    this.memberService.updateMembersList();
  }
}
