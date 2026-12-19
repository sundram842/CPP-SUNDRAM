import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectMemberService } from '../../services/select-member-service/select-member.service';
import { Subscription } from 'rxjs';
import { UserResponse } from 'src/app/dashboard/data-providers/dashboard.service';
import { User } from 'src/app/user/models/eligible-user';
import { Member } from 'src/app/user/models/change-password-constants';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-select-member',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './select-member.component.html',
  styleUrls: ['./select-member.component.scss'],
})
export class SelectMemberComponent {
  private memberListSub!: Subscription;

  public membersLoading: boolean = false;

  public showError: boolean = false;

  public membersList?: User[];

  public member = Member;

  errorMessage?: string;

  @Input({ required: false }) includedUserIds?: number[];

  @Input({ required: false }) excludedUserIds?: number[];

  @Input({ required: true }) context!: string;

  @Output() memberId: EventEmitter<User> = new EventEmitter();

  constructor(
    private selectMemberService: SelectMemberService,
    private snackBar: MatSnackBar,
    private readonly translate: TranslateService,
  ) {}

  ngOnInit() {
    this.getMembersList();
  }

  private getMembersList() {
    this.membersLoading = true;
    this.memberListSub = this.selectMemberService
      .getMembersList(this.includedUserIds, this.excludedUserIds)
      .subscribe({
        next: (res: UserResponse) => {
          if (res?.success && res?.data) {
            this.showError = false;
            this.membersList = res?.data;
            this.membersList.sort(
              (a, b) => Number(b.isPrimary) - Number(a.isPrimary),
            );
          } else {
            this.showError = true;
            this.errorMessage = res.message;
            this.snackBar.open(
              this.translate.instant('INVITE.COPY_SNACKBAR'),
              'OK',
              {
                duration: 3000,
              },
            );
          }
          this.membersLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public memberChange(valueId: User): void {
    this.memberId.emit(valueId);
  }

  public ngOnDestroy() {
    if (this.memberListSub) {
      this.memberListSub.unsubscribe();
    }
  }
}
