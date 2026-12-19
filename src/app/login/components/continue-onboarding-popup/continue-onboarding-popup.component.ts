import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { Router } from '@angular/router';
import { EnrollNowComponent } from 'src/app/dashboard/components/enroll-now/enroll-now.component';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { SettingService } from 'src/app/global/services/setting.service';

@Component({
  selector: 'app-continue-onboarding-popup',
  templateUrl: './continue-onboarding-popup.component.html',
  styleUrls: ['./continue-onboarding-popup.component.scss'],
})
export class ContinueOnboardingPopupComponent {
  public displaySkipOnboarding!: boolean;

  public onboardingLoader: boolean = false;

  constructor(
    private router: Router,
    private sessionService: SessionService,
    private readonly dialogRef: MatDialogRef<ContinueOnboardingPopupComponent>,
    private matDialog: MatDialog,
    private readonly settingService: SettingService,
    @Inject(MAT_DIALOG_DATA) public data: boolean,
  ) {}

  ngOnInit(): void {
    this.displaySkipOnboarding = this.data;
  }

  public skipOnboarding() {
    this.dialogRef.close();
    this.router.navigate(['/dashboard']);
    this.matDialog.open(EnrollNowComponent, {
      width: '450px',
      panelClass: ['custommodal', 'enrollPopupModal'],
      disableClose: true,
    });
  }

  public continueOnboarding() {
    this.dialogRef.close(true);
  }

  // public getSkipOnboardingStatus() {
  //   this.onboardingLoader = true;
  //   this.settingService
  //     .getSettingDetails('skipOnboarding')
  //     .subscribe((response: SettingResponse) => {
  //       if (response?.status && response?.success) {
  //         this.displaySkipOnboarding = response.status;
  //         console.log(this.displaySkipOnboarding);
  //       }
  //     });
  //   this.onboardingLoader = false;
  // }
}
