import { Component, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  Model,
  ValidatedErrorsOnCurrentPageEvent,
  ServerValidateQuestionsEvent,
  ValueChangedEvent,
  ValueChangingEvent,
} from 'survey-core';
import { SurveyNG } from 'survey-angular';
import { environment } from 'src/environments/environment';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { ContinueOnboardingPopupComponent } from 'src/app/login/components/continue-onboarding-popup/continue-onboarding-popup.component';
import { SurveyModule } from 'survey-angular-ui';
import { Onboarding, Register } from '../../models/onboarding';
import { SessionService } from '../../services/session-service/session.service';
import {
  OnboardingService,
  PostOnboardingResponse,
  PostRegisterResponse,
} from '../../services/onboarding-service/onboarding.service';

import { BreakpointObserver } from '@angular/cdk/layout';
import { Subscription, firstValueFrom } from 'rxjs';
import { SurveySharedModule } from 'src/app/customize-survey/survey-shared.module';
// import { themeJson } from '../../constants/onboardingTheme';
import { Converter } from 'showdown';
import { EnrollNowComponent } from 'src/app/dashboard/components/enroll-now/enroll-now.component';
import { RegisterSource } from 'src/app/login/models/login-constant';

import { themeJson } from './theme';
import {
  SettingResponse,
  SettingService,
} from '../../services/setting.service';
import { PageEnum, SettingsEnum } from '../../models/global-constants';
const mediaQuery = '(max-width: 1024px)';
@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, SurveySharedModule, SurveyModule],
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.scss'],
})
export class OnboardingComponent {
  public model!: Model;

  public showError?: boolean;

  public errorMessage?: string;

  private getOnboardingQuestionsSub?: Subscription;

  private postOnboardingQuestionsSub?: Subscription;

  private getSettingDetails?: Subscription;

  private registerUserSub?: Subscription;

  private getContinuedOnboardingQnsSub?: Subscription;

  private getAdminPermissionSub?: Subscription;

  public loader: boolean = false;

  // public mainContentElements!: HTMLElement | null;
  private mainContentElements!: any;

  public isSmallScreen = false;

  public currentIndex = 0;

  public userId?: string;

  public registerSource!: RegisterSource;

  public userEmail!: string;

  public onBoardingLoader?: boolean = false;

  public registrationData?: {
    [k: string]: any;
  };

  public onboardingData?: {
    [k: string]: any;
  };

  stepImages: any[] = [
    environment.stepImages.stepOne,
    environment.stepImages.stepTwo,
    environment.stepImages.stepThree,
    environment.stepImages.stepFour,
    environment.stepImages.stepFive,
    environment.stepImages.stepSix,
    environment.stepImages.stepSeven,
  ];

  constructor(
    private readonly onboardingService: OnboardingService,
    private readonly sessionService: SessionService,
    private readonly dialog: MatDialog,
    private router: Router,
    private readonly snackBar: MatSnackBar,
    private readonly translate: TranslateService,
    private el: ElementRef,
    private breakpointObserver: BreakpointObserver,
    private readonly settingService: SettingService,
  ) {
    const { email, registerSource } = window.history.state;
    const token = this.sessionService.accessToken;
    if (token) {
      this.router.navigate(['dashboard']);
      return;
    }
    if (!email) {
      this.router.navigate(['login']);
      return;
    }
    this.registerSource = registerSource;
    if (!this.registerSource && email) {
      this.registerSource = RegisterSource.EMAIL;
    }
    if (!this.registerSource) {
      this.router.navigate(['login']);
      return;
    }
    this.userEmail = email;
  }

  ngOnInit() {
    this.getOnboardingQuestions();
    this.mainContentElements = document.getElementsByClassName('main-content');
    if (this.mainContentElements?.length > 0) {
      const mainContentElement = this.mainContentElements[0] as HTMLElement;
      mainContentElement.style.padding = '0 0 0 0';
    }
    this.breakpointObserver.observe([mediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
  }

  private getOnboardingQuestions(): void {
    this.onBoardingLoader = true;
    this.getOnboardingQuestionsSub = this.onboardingService
      .getOnboardingQuestions(this.registerSource)
      .subscribe((res: any) => {
        if (res.success && res.data) {
          this.showError = false;
          if (this.userEmail) {
            res.data = JSON.parse(
              JSON.stringify(res.data).replace('{{email}}', this.userEmail),
            );
          }
          this.getAdminPermission(res.data);
        } else {
          if (res?.message) {
            this.openSnackBar(
              this.translate.instant(`ONBOARDING_ERROR_MSGS.${res.message}`),
            );
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
        }
        this.onBoardingLoader = false;
      });
  }

  private getAdminPermission(onBoardingPage: any): void {
    this.loader = true;
    this.getAdminPermissionSub = this.settingService
      .getSettingDetails(SettingsEnum.SHOWREFFERAL)
      .subscribe({
        next: (res: SettingResponse) => {
          if (res?.success && !res?.status) {
            const filteredPages = onBoardingPage.pages.filter(
              (page: any) => page.pageId !== PageEnum.REFERRALCODE,
            );
            onBoardingPage.pages = filteredPages;
          }
          this.setupOnboradingForm(onBoardingPage);
          this.loader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private setupOnboradingForm(surveyJson: any): void {
    const survey = new Model(surveyJson);
    SurveyNG.render('surveyContainer', { model: survey });
    this.prefillRegistrationData(survey);
    this.surveyPrerequisites(survey);
    // survey.onValidateQuestion.add(this.validateSetPassword);
    //urvey.onComplete.add(this.registerUser)
    // survey.onCompleting.add(async (sender: any) => await this.loginService.registerUser(sender).toPromise().catch(error => { console.error(error);
    //   throw error;}));
    survey.onComplete.add((sender) => this.registerUser(sender.data));
    survey.applyTheme(themeJson);
    this.model = survey;
    this.handleCurrentPageChange(survey);
    this.AfterPageRender(survey);
    // survey.showProgressBar = 'top';
    // survey.progressBarType = 'pages';
    // survey.showCompletePage = false;
    document.body.style.backgroundColor = 'var(--color1)';
  }

  private surveyPrerequisites(survey: Model): void {
    var converter = new Converter();
    // survey.onUpdateQuestionCssClasses.add((_survey, options) => {
    //   if (options.question.name === 'lastName') {
    //     options.cssClasses['root'] += ' test1';
    //   }
    // });

    // Trims the value for all the survey questions
    survey.onValueChanging.add((_survey, options: ValueChangingEvent) => {
      const value = options.value;
      if (typeof value === 'string') {
        options.value = value.trim();
      }
    });

    // Trims the value for all the survey questions
    survey.onValueChanged.add((_survey, options: ValueChangedEvent) => {
      const value = options.value;
      if (typeof value === 'string') {
        options.value = value.trim();
        if (!options.question.hasOther) {
          options.question.value = value.trim();
        }
      }
    });

    //Page level Custom css classes
    survey.onUpdatePageCssClasses.add((_survey, options) => {
      if (options.page.name === 'address') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' addressPage';
        } else {
          options.cssClasses.page.root = ' addressPage';
        }
      }

      if (options.page.name === 'Password') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' passwordPage';
        } else {
          options.cssClasses.page.root = ' passwordPage';
        }
      }

      if (options.page.name === 'userDetails') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' userDetailsPage';
        } else {
          options.cssClasses.page.root = ' userDetailsPage';
        }
      }

      if (options.page.name === 'referralCode') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' referralCodePage';
        } else {
          options.cssClasses.page.root = ' referralCodePage';
        }
      }

      if (options.page.name === 'conscentPage') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' conscentPage';
        } else {
          options.cssClasses.page.root = ' conscentPage';
        }
      }

      if (options.page.name === 'extraInformation') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' extraInformationPage';
        } else {
          options.cssClasses.page.root = ' extraInformationPage';
        }
      }

      if (options.page.name === 'MedicalDetails') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' MedicalDetailsPage';
        } else {
          options.cssClasses.page.root = ' MedicalDetailsPage';
        }
      }
    });

    //Panel level Custom css classes

    survey.onUpdatePanelCssClasses.add((_survey, options) => {
      if (options.panel.name === 'userDetailsPanel') {
        options.cssClasses.panel.content += ' userDetailsPanelContent';
      }

      if (options.panel.name === 'conscentPage') {
        options.cssClasses.panel.content += ' termsPanelContent';
      }
    });

    //Question Level Custom css classes
    survey.onUpdateQuestionCssClasses.add((_survey, options) => {
      if (options.question.name === 'set_password') {
        options.cssClasses.title += ' temporaryQuestionElement';
      }

      if (options.question.name === 'ageConsent') {
        options.cssClasses.headerTop += ' temporaryQuestionElement';
        options.cssClasses.rootRow += ' removeMargin';
      }

      if (options.question.name === 'address') {
        options.cssClasses.title += ' temporaryQuestionElement';
      }

      if (options.question.name === 'termsConsent') {
        options.cssClasses.root += ' termsConsentCssClass';
      }
    });

    // ReferralCode Validation
    survey.onServerValidateQuestions.add(
      (_survey, { data, errors, complete }: ServerValidateQuestionsEvent) => {
        const referralCode = data.referralCode;
        if (!referralCode) {
          complete();
          return;
        }
        firstValueFrom(
          this.onboardingService.checkReferralCode(referralCode),
        ).then((response) => {
          if (!response.success) {
            errors.referralCode = response.message;
          }
          complete();
        });
      },
    );

    // Markdown to HTML conversion for question title
    survey.onTextMarkdown.add((_survey, options) => {
      //convert the markdown text to html
      var str = converter.makeHtml(options.text);
      //remove root paragraphs <p></p>
      str = str.substring(3);
      str = str.substring(0, str.length - 4);
      //set html
      options.html = str;
    });

    // Ignoring custom validations post validations
    survey.onValidatedErrorsOnCurrentPage.add(
      (_, options: ValidatedErrorsOnCurrentPageEvent) => {
        if (options.errors.find((e) => (!!e.text && !e.visible) || e.visible)) {
          return;
        }
        if (options.errors.length > 0) {
          if (survey.ignoreValidation) {
            survey.ignoreValidation = false;
            return;
          }
          survey.ignoreValidation = true;
          survey.nextPage();
          if (survey.currentPageNo === survey.PageCount) {
            survey.doComplete();
          }
          survey.ignoreValidation = false;
          return;
        }
      },
    );
  }

  private setupContinuedOnboardingForm(surveyJson: any): void {
    const survey = new Model(surveyJson);
    SurveyNG.render('surveyContainer', { model: survey });
    this.prefillOnboardingData(survey);
    //urvey.onComplete.add(this.registerUser)
    //survey.onCompleting.add(sender => {throw new Error()});
    this.surveyPrerequisites(survey);

    survey.onComplete.add((sender) => this.postOnboardingResponse(sender.data));
    survey.applyTheme(themeJson);
    this.model = survey;
    this.handleCurrentPageChange(survey);
    // survey.showProgressBar = 'top';
    // survey.progressBarType = 'pages';
    // survey.showCompletePage = false;
    document.body.style.backgroundColor = 'var(--color1)';
  }

  private prefillRegistrationData(survey: Model): void {
    if (this.registrationData) {
      for (const key in this.registrationData) {
        if (Object.prototype.hasOwnProperty.call(this.registrationData, key)) {
          survey.setValue(key, this.registrationData[key]);
        }
      }
    }
  }

  private prefillOnboardingData(survey: Model): void {
    if (this.onboardingData) {
      for (const key in this.onboardingData) {
        if (Object.prototype.hasOwnProperty.call(this.onboardingData, key)) {
          survey.setValue(key, this.onboardingData[key]);
        }
      }
    }
  }

  private registerUser(sender: any) {
    this.registrationData = sender;
    this.onBoardingLoader = true;
    //const data: Register = sender;
    const data = Register.bindFormData(
      sender,
      this.registerSource,
      this.userEmail,
    );
    this.registerUserSub = this.onboardingService.registerUser(data).subscribe({
      next: (response: PostRegisterResponse) => {
        if (response.success && response?.data?.userId) {
          this.userId = response?.data.userId;
          const sessionData = response?.data?.tokens;
          const jwtToken = sessionData?.access?.token;
          const refreshToken = sessionData?.refresh?.token;
          this.sessionService.storeTokenInLocalStorage(jwtToken, refreshToken);
          ++this.currentIndex;
          this.getSkipOnboardingStatus();
          //this.loginUser(sender);
        } else {
          this.getOnboardingQuestions();
          if (response?.message) {
            this.openSnackBar(
              this.translate.instant(
                `ONBOARDING_ERROR_MSGS.${response.message}`,
              ),
            );
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
          // this.errorMessage = response.message;
        }
        this.onBoardingLoader = false;
      },
    });
  }

  private showContinueOnboarding(status: boolean): void {
    this.getContinuedOnboardingQns();
    this.dialog
      .open(ContinueOnboardingPopupComponent, {
        panelClass: ['custommodal', 'continueOnboardingForm'],
        width: '470px',
        disableClose: true,
        data: status,
      })
      .afterClosed()
      .subscribe((data) => {
        if (data === true) {
          // this.getContinuedOnboardingQns();
        }
      });
  }

  private getContinuedOnboardingQns(): void {
    this.onBoardingLoader = true;
    this.getContinuedOnboardingQnsSub = this.onboardingService
      .getContinueOnboardingQuestions()
      .subscribe((res: any) => {
        if (res.success && res.data) {
          this.showError = false;
          this.setupContinuedOnboardingForm(res.data);
          //this.router.navigate(['/login/onboarding']);
        } else {
          if (res?.message) {
            this.openSnackBar(
              this.translate.instant(`ONBOARDING_ERROR_MSGS.${res.message}`),
            );
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
        }
        this.onBoardingLoader = false;
      });
  }

  private postOnboardingResponse(sender: any) {
    this.onBoardingLoader = true;
    this.onboardingData = sender;
    const data = new Onboarding(sender);
    this.postOnboardingQuestionsSub = this.onboardingService
      .postOnboarding(data)
      .subscribe({
        next: (response: PostOnboardingResponse) => {
          if (response.success) {
            this.router.navigate(['/dashboard']);
            this.dialog.open(EnrollNowComponent, {
              width: '450px',
              panelClass: ['custommodal', 'enrollPopupModal'],
              disableClose: true,
            });
            // this.userId=response.data.userId;
            //this.loginUser(sender);
          } else {
            this.getContinuedOnboardingQns();
            if (response?.message) {
              this.openSnackBar(
                this.translate.instant(
                  `ONBOARDING_ERROR_MSGS.${response.message}`,
                ),
              );
            } else {
              this.snackBar.open(
                this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
                this.translate.instant('OK'),
                { duration: 5000 },
              );
            }
            // this.showError = true;
            // this.errorMessage = response.message;
          }
          this.onBoardingLoader = false;
        },
      });
  }

  public openSnackBar(msg: string, duration: number = 5000) {
    if (msg)
      this.snackBar.open(msg, this.translate.instant('GLOBAL.OK'), {
        duration: duration,
      });
  }

  private handleCurrentPageChange(survey: Model) {
    survey.onCurrentPageChanged.add((sender, { isNextPage, isPrevPage }) => {
      survey.ignoreValidation = false;
      document.getElementById('custom_Back_btn')?.remove();
      document.getElementById('account_Create_btn')?.remove();
      const nextElement = document.getElementById('sv-nav-next');
      if (nextElement) {
        nextElement.style.display = 'block';
      }
      if (isNextPage) {
        this.currentIndex++;
      } else if (isPrevPage) {
        this.currentIndex--;
      }
    });
  }

  private AfterPageRender(survey: Model) {
    survey.onAfterRenderPage.add(() => {
      const currentPageNo = survey.currentPageNo;
      const button = document.getElementById('custom_Back_btn') as HTMLElement;
      document.getElementById('sv-nav-next') as HTMLElement;
      document.getElementById('account_Create_btn') as HTMLElement;

      if (currentPageNo === 0) {
        survey.addNavigationItem({
          id: 'custom_Back_btn',
          title: 'Previous',
          css: 'custom_Back_btn',
          innerCss: 'sd-btn sd-navigation__prev-btn custom_prev_btn',
          visibleIndex: 25,
          action: () => {
            window.location.href = '/login';
          },
        });
      } else if (button) {
        button.style.display = 'none';
      }
    });
  }

  public ngOnDestroy() {
    document.body.style.backgroundColor = ' ';

    if (this.mainContentElements?.length > 0) {
      const mainContentElement = this.mainContentElements[0] as HTMLElement;
      mainContentElement.style.padding = '';
    }
    if (this.getOnboardingQuestionsSub) {
      this.getOnboardingQuestionsSub.unsubscribe();
    }
    if (this.registerUserSub) {
      this.registerUserSub.unsubscribe();
    }
    if (this.getContinuedOnboardingQnsSub) {
      this.getContinuedOnboardingQnsSub.unsubscribe();
    }
    if (this.postOnboardingQuestionsSub) {
      this.postOnboardingQuestionsSub.unsubscribe();
    }
    if (this.getAdminPermissionSub) {
      this.getAdminPermissionSub.unsubscribe();
    }
    if (this.getSettingDetails) {
      this.getSettingDetails.unsubscribe();
    }
  }

  public getSkipOnboardingStatus() {
    this.getSettingDetails = this.settingService
      .getSettingDetails(SettingsEnum.SKIPONBOARDING)
      .subscribe((response: SettingResponse) => {
        if (response?.success) {
          if (response?.status) {
            this.showContinueOnboarding(response?.status);
          } else {
            this.getContinuedOnboardingQns();
          }
        } else {
          this.openSnackBar(
            this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
          );
        }
      });
  }
}
