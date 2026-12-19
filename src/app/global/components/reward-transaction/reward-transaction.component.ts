import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MemberService,
  RewardTransactionResponse,
} from '../../services/members/member.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { RewardTransaction } from '../../models/reward-transaction';
import { MaterialModule } from 'src/app/shared/material/material.module';

@Component({
  selector: 'app-reward-transaction',
  standalone: true,
  imports: [CommonModule, MaterialModule, TranslateModule],
  templateUrl: './reward-transaction.component.html',
  styleUrls: ['./reward-transaction.component.scss'],
})
export class RewardTransactionComponent {
  private getRewardTransactionSub!: Subscription;

  public rewardTransactions!: RewardTransaction[];

  public rewardTransactionLoading: boolean = false;

  public errorMessage?: string;

  public showError: boolean = false;

  public currentTab!: number;

  @Input({ required: true }) impersonationId!: string;

  @Input({ required: true }) selectedTab!: number;

  constructor(
    private memberService: MemberService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {}

  public ngOnChanges() {
    this.currentTab = this.selectedTab;
    if (this.currentTab === 2) {
      this.getRewardTransactions();
    }
  }

  private getRewardTransactions() {
    this.rewardTransactionLoading = true;
    this.getRewardTransactionSub = this.memberService
      .getRewardTransaction(this.impersonationId)
      .subscribe({
        next: (res: RewardTransactionResponse) => {
          if (res?.success && res?.responseData) {
            this.showError = false;
            this.rewardTransactions = res?.responseData;
          } else {
            this.showError = true;
            this.errorMessage = res.message;
          }
          this.rewardTransactionLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public ngOnDestroy() {
    if (this.getRewardTransactionSub) {
      this.getRewardTransactionSub.unsubscribe();
    }
  }
}
