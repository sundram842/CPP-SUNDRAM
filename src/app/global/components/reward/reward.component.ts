import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { Reward } from '../../models/reward-constant';
import {
  MemberService,
  RewardResponse,
} from '../../services/members/member.service';

@Component({
  selector: 'app-reward',
  standalone: true,
  imports: [CommonModule, MaterialModule, TranslateModule],
  templateUrl: './reward.component.html',
  styleUrls: ['./reward.component.scss'],
})
export class RewardComponent {
  @Input({ required: true }) impersonationId!: string;

  @Input({ required: true }) selectedTab!: number;

  private getMemberRewardSub!: Subscription;

  public memberReward!: Reward;

  public rewardsLoading: boolean = false;

  public errorMessage?: string;

  public showError: boolean = false;

  public currentTab!: number;

  constructor(
    private memberService: MemberService,
    private breakpointObserver: BreakpointObserver,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {}

  public ngOnChanges() {
    this.currentTab = this.selectedTab;
    if (this.currentTab === 2) {
      this.getMemberReward();
    }
  }

  public getMemberReward(): void {
    this.rewardsLoading = true;
    this.getMemberRewardSub = this.memberService
      .getMemberRewards(this.impersonationId)
      .subscribe({
        next: (res: RewardResponse) => {
          if (res?.success && res?.responseData) {
            this.showError = false;
            this.memberReward = res?.responseData;
          } else {
            this.showError = true;
            this.errorMessage = res.message;
          }
          this.rewardsLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public ngOnDestroy() {
    if (this.getMemberRewardSub) {
      this.getMemberRewardSub.unsubscribe();
    }
  }
}
