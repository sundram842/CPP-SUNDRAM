import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DashboardService,
  UserResponse,
} from 'src/app/dashboard/data-providers/dashboard.service';
import { User } from 'src/app/user/models/eligible-user';
import { Subscription } from 'rxjs';
import { MembersComponent } from '../member/member.component';
import { MemberContext } from 'src/app/dashboard/models/appointment-constant';
import { MatDialog } from '@angular/material/dialog';
import { MemberDetailComponent } from '../member-detail/member-detail.component';
import { TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MemberService } from '../../services/members/member.service';

const mediaQuery = '(max-width: 540px)';
const tabMediaQuery = '(max-width: 1024px)';

@Component({
  selector: 'app-members-list',
  standalone: true,
  imports: [CommonModule, MembersComponent, SharedModule],
  templateUrl: './members-list.component.html',
  styleUrls: ['./members-list.component.scss'],
})
export class MembersListComponent {
  displayedColumns: string[] = ['name', 'age'];

  public membersList!: User[];

  public showError: boolean = false;

  public errorMessage?: string;

  private getAllMembersSub!: Subscription;

  public isSmallScreen: boolean = false;

  public isTabScreen: boolean = false;

  public membersLoading: boolean = false;

  public context = MemberContext;

  @Input({ required: true }) memberContext!: MemberContext;

  @Input({ required: false }) selectedTab?: number;

  @Output() dataToUserProfile = new EventEmitter<boolean>();

  @Input({ required: false }) memberAdded: boolean = false;

  constructor(
    private dashboardService: DashboardService,
    private breakpointObserver: BreakpointObserver,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
    private memberService: MemberService,
  ) {}

  public ngOnInit() {
    if (this.memberContext === MemberContext.MEMBERS) {
      this.getMembersList();
    }

    if (this.memberContext === MemberContext.MEMBERS_LIST) {
      this.getMembersListForProfile();
    }
    this.memberService.updateMemberList.subscribe(() => {
      this.getMembersListForProfile();
    });

    this.breakpointObserver.observe([mediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
    this.breakpointObserver.observe([tabMediaQuery]).subscribe((state) => {
      this.isTabScreen = state.matches;
    });
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (
      this.selectedTab === 1 &&
      this.memberContext === MemberContext.MEMBERS_LIST
    ) {
      this.getMembersListForProfile();
    }
    if (changes.memberAdded.currentValue === true) {
      this.getMembersList();
    }
  }

  public getMembersList(): void {
    this.membersLoading = true;
    this.getAllMembersSub = this.dashboardService.getMembersList().subscribe({
      next: (res: UserResponse) => {
        if (res?.success && res?.data) {
          this.showError = false;
          this.membersList = res?.data;
        } else {
          this.showError = true;
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
          this.errorMessage = res.message;
        }
        this.membersLoading = false;
      },
      error(err) {
        console.log(err);
      },
    });
  }

  public openRowActions(event: Event): void {
    event.stopPropagation();
  }

  private getMembersListForProfile(): void {
    this.membersLoading = true;
    this.getAllMembersSub = this.dashboardService
      .getMembersListForProfile()
      .subscribe({
        next: (res: UserResponse) => {
          if (res?.success && res?.data) {
            this.showError = false;
            this.membersList = res?.data;
          } else {
            this.showError = true;
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
            this.errorMessage = res.message;
          }
          this.membersLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public openMemberDetail(memberId: string): void {
    this.dialog
      .open(MemberDetailComponent, {
        width: '1000px',
        panelClass: ['custommodal', 'tabsModal', 'membersViewPopup'],
        data: memberId,
        disableClose: true,
      })
      .afterClosed()
      .subscribe((val: boolean) => {
        if (val) {
          this.getMembersList();
          this.sendDataToUserProfile();
        }
      });
  }

  public sendDataToUserProfile() {
    this.dataToUserProfile.emit(true);
  }

  public isLongText(text: string): boolean {
    return text.length > 35;
  }

  public ngOnDestroy() {
    if (this.getAllMembersSub) {
      this.getAllMembersSub.unsubscribe();
    }
  }
}
