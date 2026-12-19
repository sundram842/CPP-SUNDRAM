import { Component, OnDestroy, OnInit } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterModule,
} from '@angular/router';
import { BreakpointObserver } from '@angular/cdk/layout';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import {
  GetUserProfileData,
  StudentSelectionService,
} from 'src/app/user/data-providers/student-selection.service';
import { User } from 'src/app/user/models/eligible-user';
import { InvitePopupComponent } from 'src/app/user/components/invite-popup/invite-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { PasswordDialogComponent } from 'src/app/user/components/password-dialog/password-dialog.component';
import { HeaderRout } from '../layout-constant';
import { filter } from 'rxjs/operators';
import {
  HeaderLink,
  SettingsEnum,
} from 'src/app/global/models/global-constants';
import { NotificationService } from 'src/app/global/services/notification/notification.service';
import { Subscription } from 'rxjs';
import { MemberService } from 'src/app/global/services/members/member.service';
import { CommonModule } from '@angular/common';
import { NotificationListComponent } from 'src/app/global/components/notification-list/notification-list.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import {
  SettingResponse,
  SettingService,
} from 'src/app/global/services/setting.service';
import { MatSnackBar } from '@angular/material/snack-bar';
const mediaQuery = '(max-width: 540px)';
const tabMediaQuery = '(max-width: 1024px)';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    NotificationListComponent,
    TranslateModule,
    SharedModule,
    RouterModule,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  public headerName: string = '';

  public partnerLogo = environment.partnerLogo;

  public isSmallScreen: boolean = false;

  public isTabScreen: boolean = false;

  public isOpen: boolean = false;

  public display: boolean = true;

  public isprofileOpen: boolean = false;

  public user?: User;

  public showError?: boolean;

  public errorMessage?: string;

  public currentRoute?: NavigationEnd;

  public headerContent: any = { title: '' };

  public headerLink?: HeaderLink;

  public headerLinks = HeaderLink;

  public path?: string;

  public verifyemail: string = HeaderRout.VERIFY_EMAIL;

  public notificationsCount?: number;

  private notificationCountSub!: Subscription;

  private getAdminPermissionSub?: Subscription;

  public isShowReferral?: boolean | undefined;

  constructor(
    private breakpointObserver: BreakpointObserver,
    private router: Router,
    private translate: TranslateService,
    private readonly sessionService: SessionService,
    private readonly commonService: CommonService,
    private readonly userService: StudentSelectionService,
    private readonly dialog: MatDialog,
    private activatedRoute: ActivatedRoute,
    private notificationService: NotificationService,
    private memberService: MemberService,
    private readonly settingService: SettingService,
    private snackBar: MatSnackBar,
  ) {
    this.commonService.getHeader().subscribe((data) => {
      this.headerContent = data;
    });
  }

  ngOnInit(): void {
    this.getAdminPermission();
    this.headerLink =
      (this.activatedRoute.snapshot.firstChild?.data
        ?.headerLink as HeaderLink) ??
      (this.activatedRoute.snapshot.firstChild?.firstChild?.data
        ?.headerLink as HeaderLink);
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateHeaderContent();
      });
    this.breakpointObserver.observe([mediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
    this.breakpointObserver.observe([tabMediaQuery]).subscribe((state) => {
      this.isTabScreen = state.matches;
    });
    this.sessionService.tokenUpdate.subscribe((loggedOut) => {
      if (loggedOut) {
        this.user = undefined;
        return;
      }
      this.getUserProfile();
    });
    if (this.sessionService.accessToken) {
      this.getUserProfile();
      this.subscribeNotificationCount();
      this.notificationService.subscribeNotificationCount();
    }
    this.memberService.updateHeader.subscribe(() => {
      this.getUserProfile();
    });
    if (this.headerContent.title === '') {
      this.updateHeaderContent();
    }
  }

  private updateHeaderContent() {
    this.headerLink =
      (this.activatedRoute.snapshot.firstChild?.data
        ?.headerLink as HeaderLink) ??
      (this.activatedRoute.snapshot.firstChild?.firstChild?.data
        ?.headerLink as HeaderLink);
    // Access and use the route data as needed in AppComponent
    //TODO: need to change after demo
    if (this.headerLink == HeaderLink.dashboard) {
      this.headerContent = {
        title: this.translate.instant('HEADER.DASHBOARD'),
      };
    } else if (this.headerLink == HeaderLink.profile) {
      this.headerContent = {
        title: this.translate.instant('HEADER.PROFILE'),
      };
    } else if (this.headerLink == HeaderLink.studentSelection) {
      this.headerContent = {
        title: this.translate.instant('STUDENT_SELECTION.SELECT_STUDENT'),
      };
    } else if (
      (this.activatedRoute.snapshot.firstChild?.firstChild?.data
        ?.headerLink as HeaderLink) == HeaderLink.view
    ) {
      this.headerContent = {
        title: this.translate.instant('GLOBAL.CLASS_DETAIL_HEADER'),
      };
    } else if (this.headerLink == HeaderLink.classes) {
      this.headerContent = {
        title: this.translate.instant('GLOBAL.CLASSES_HEADER'),
      };
    }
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

  subscribeNotificationCount(): void {
    this.notificationCountSub = this.notificationService
      .subscribeNotificationCountPeriodically()
      .subscribe();

    this.notificationService.notificationCount().subscribe((count) => {
      this.notificationsCount = count;
    });
  }

  navigateToNotifications(): void {
    this.router.navigateByUrl('/notifications');
    this.toggleOffcanvas();
  }

  get location() {
    return this.sessionService.getSlug();
  }

  public toggleOffcanvas() {
    this.notificationService.getNotificationCount().subscribe((data) => {
      if (data.success) this.notificationsCount = data.count;
    });
    this.isOpen = !this.isOpen;
    const body = document.body;

    if (this.isOpen) {
      body.classList.add('notifications-open');
    } else {
      body.classList.remove('notifications-open');
    }
  }

  public toggleSidebar() {
    this.isprofileOpen = !this.isprofileOpen;
    const body = document.body;
    if (this.isprofileOpen) {
      body.classList.add('profile-open');
    } else {
      body.classList.remove('profile-open');
    }
  }

  public get displayItems() {
    this.path = this.router.url;
    if (this.path === HeaderRout.SIGN_UP || this.path === this.verifyemail) {
      return false;
    } else {
      return true;
    }
    // if(this.isSmallScreen){
    //    this.profilecanvas();
    // }
    // this.profilecanvas();
  }
  // public get verifyEmailItems()
  // {
  //    const path=this.router.url
  //    if(path === HeaderRout.)
  // }

  public get checkToken() {
    this.display = false;
    const atk = this.sessionService.accessToken;
    if (atk) {
      return true;
    } else {
      return false;
    }
  }

  public logout(): void {
    // sessionData is obj stored in local storage at the time of login api success true;
    this.sessionService.postLogout();
    this.router.navigate(['/login']);
  }

  public navigateToProfile(): void {
    this.toggleSidebar();
  }

  public getUserProfile(): void {
    this.userService.getUserProfile().subscribe((res: GetUserProfileData) => {
      if (res.success && res.user) {
        this.showError = false;
        this.user = res.user;
      } else {
        this.showError = true;
        this.errorMessage = res.message;
        this.user = undefined;
      }
    });
  }

  public inviteMember(): void {
    this.toggleSidebar();
    this.dialog.open(InvitePopupComponent, {
      width: '500px',
      panelClass: ['custommodal', 'invitePopupModal'],
      disableClose: true,
    });
  }

  public changePassword() {
    this.toggleSidebar();
    this.dialog.open(PasswordDialogComponent, {
      width: '500px',
      panelClass: ['custommodal', 'changePasswordPopup'],
      disableClose: true,
    });
  }

  public isLongText(text: string): boolean {
    return text.length > 35;
  }

  ngOnDestroy(): void {
    if (this.notificationCountSub) {
      this.notificationCountSub.unsubscribe();
    }
    if (this.getAdminPermissionSub) {
      this.getAdminPermissionSub.unsubscribe();
    }
  }
}
