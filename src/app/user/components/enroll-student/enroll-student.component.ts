import { AfterViewInit, Inject, Component, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { Subscription, firstValueFrom } from 'rxjs';
import {
  Model,
  ServerValidateQuestionsEvent,
  ValidatedErrorsOnCurrentPageEvent,
} from 'survey-core';
import {
  EnrollAnswersResponse,
  GetUserProfileData,
  StudentSelectionService,
} from '../../data-providers/student-selection.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { ErrorMessage } from 'src/app/global/models/login-constant';
import { SurveyNG } from 'survey-angular';
import { themeJson } from 'src/app/global/components/onboarding/theme';
import { Converter } from 'showdown';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { AddMemberComponent } from '../add-member/add-member.component';
import { EnrollDetail } from '../../models/add-member';
import { BreakpointObserver } from '@angular/cdk/layout';
import { StepperOrientation } from '@angular/material/stepper';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
export interface EnrollmentAnswers {
  medicalAllergies: string;
  medicalHistory: string;
  emergencyContacts: string[];
  guardians: string[];
}
export interface EnrollmentPopupData {
  batchId: number;
  studentId: string;
  trailStatus: boolean;
  studentName: string;
}
@Component({
  selector: 'app-enroll-student',
  templateUrl: './enroll-student.component.html',
  styleUrls: ['./enroll-student.component.scss'],
})
export class EnrollStudentComponent implements AfterViewInit {
  public memberLoader?: boolean;

  private addMemberSub?: Subscription;

  public showError?: boolean;

  public errorMessage?: String;

  public currentIndex = 0;

  public pages?: any[];

  private enrollmentAnswersSub!: Subscription;

  public enrollmentAnswers!: any;

  @ViewChild('stepper', { static: false }) stepper?: MatStepper;

  public survey?: Model;

  stepperManualOverride: boolean = false;

  private memberJson: any;

  stepperOrientation!: Observable<StepperOrientation>;

  constructor(
    private dialog: MatDialog,
    private readonly onboardingService: StudentSelectionService,
    private readonly snackBar: MatSnackBar,
    private readonly translate: TranslateService,
    private sessionService: SessionService,
    private matDialogRef: MatDialogRef<EnrollStudentComponent>,
    private breakpointObserver: BreakpointObserver,
    private commonService: CommonService,
    @Inject(MAT_DIALOG_DATA) public data: EnrollmentPopupData,
    // private readonly matDialogRef: MatDialogRef<AddMemberComponent>
  ) {}

  ngOnInit() {
    this.getEnrollmentAnswers();
    this.getStudentDetail();

    this.stepperOrientation = this.breakpointObserver
      .observe('(min-width: 600px)')
      .pipe(map(({ matches }) => (matches ? 'horizontal' : 'vertical')));
  }

  ngAfterViewInit() {
    this.removeTootlTip();
  }

  close() {}

  onStepChange(event: StepperSelectionEvent): void {
    this.removeTootlTip();
    if (
      this.stepper?.selectedIndex === event.selectedIndex ||
      this.stepperManualOverride
    ) {
      this.stepperManualOverride = false;
      return;
    }
    // Get the current step index
    const currentIndex = event.selectedIndex;

    // Determine whether to allow the step change based on your conditions

    if (this.survey) {
      // this.survey.validateCurrentPage();
      // If not allowed, prevent the step change
      // const isValid = JSON.parse(this.survey.isCurrentPageValid.toString());
      if (!false) {
        setTimeout(() => {
          if (this.stepper) {
            this.stepperManualOverride = true;
            this.stepper.selectedIndex = event.previouslySelectedIndex;
          }
        }, 0);
        return;
      }

      // Save previous data and update the form
      const previousData = JSON.parse(JSON.stringify(this.survey.data));
      setTimeout(() => {
        if (this.survey) {
          this.preFilledForm(previousData);
          this.survey.currentPageNo = currentIndex;
        }
      }, 100);
    }
  }

  public getEnrollmentAnswers() {
    this.memberLoader = true;
    this.enrollmentAnswersSub = this.onboardingService
      .getEnrollmentAnswers(this.data.studentId)
      .subscribe((response: EnrollAnswersResponse) => {
        if (response.success && response.responseData) {
          this.enrollmentAnswers = response.responseData;
        }
        this.getEnrollstudentQuestions();
      });
    this.memberLoader = false;
  }

  public getStudentDetail() {
    this.onboardingService
      .getUserProfile(this.data?.studentId)
      .subscribe((response: GetUserProfileData) => {
        if (response?.success && response?.user?.displayName) {
          this.data.studentName = response?.user?.displayName;
        }
      });
  }

  private preFilledForm(memberDetail: any): void {
    this.pages = this.memberJson.pages;
    this.survey = new Model(this.memberJson);
    for (const [key, value] of Object.entries(memberDetail)) {
      this.survey.setValue(key, value);
    }
    this.commonSurveySetup(this.survey);
  }

  private getEnrollstudentQuestions() {
    this.memberLoader = true;
    this.onboardingService.getEnrollstudentQuestions().subscribe((res: any) => {
      if (res.success && res.data) {
        this.showError = false;
        res.data = JSON.parse(JSON.stringify(res.data));
        this.memberJson = res.data;
        this.setupOnboardingForm(this.memberJson);
      } else {
        this.showError = true;
        this.errorMessage = res.message;
        if (res.message === ErrorMessage.INVALID_CLIENT_ID) {
          this.snackBar.open(
            this.translate.instant('ONBOARDING.INVALID_CLIENT_ID'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
        } else {
          this.snackBar.open(
            this.translate.instant('GLOBAL.SOMETHING_WENT_WRONG'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
        }
      }
      this.memberLoader = false;
    });
  }

  private commonSurveySetup(survey: Model): void {
    SurveyNG.render('surveyContainer', { model: survey });
    this.surveyPrerequisites(survey);
    survey.onComplete.add((sender) => this.enrollStudent(sender.data));
    survey.applyTheme(themeJson);
    this.handleCurrentPageChange(survey);
    // survey.showProgressBar = 'top';
  }

  private enrollStudent(formData: any) {
    const data = EnrollDetail.bindFormData(formData);
    const enrollmentAnswersString = JSON.stringify(data);
    this.sessionService.setEnrollData(enrollmentAnswersString);
    this.matDialogRef.close(true);
    this.snackBar.open(
      this.translate.instant('ENROLL.ENROLL_STUDENT_SUCCESSFULLY'),
      this.translate.instant('OK'),
      { duration: 5000 },
    );
  }

  private surveyPrerequisites(survey: Model) {
    var converter = new Converter();
    // survey.onUpdateQuestionCssClasses.add((_survey, options) => {
    //   if (options.question.name === 'lastName') {
    //     options.cssClasses['root'] += ' test1';
    //   }
    // });

    survey.pagePrevText = 'Back';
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

      if (options.page.name === 'medicalDetails') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' medicalDetailsPage';
        } else {
          options.cssClasses.page.root = ' medicalDetailsPage';
        }
      }

      if (options.page.name === 'guardianDetails') {
        if (options.cssClasses.page?.root) {
          options.cssClasses.page.root += ' guardianDetailsPage';
        } else {
          options.cssClasses.page.root = ' guardianDetailsPage';
        }
      }
    });

    //Panel level Custom css classes

    survey.onUpdatePanelCssClasses.add((_survey, options) => {
      if (options.panel.name === 'medicalInfoPanel') {
        options.cssClasses.panel.root += ' medicalInfoPanel';
        options.cssClasses.panel.content += ' medicalInfoPanelContent';
      }

      // if (options.panel.name === 'conscentPage') {
      //   options.cssClasses.panel.content += ' termsPanelContent';
      // }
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

      if (options.question.name === 'declaration') {
        options.cssClasses.title += ' temporaryQuestionElement';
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
          if (this.survey?.ignoreValidation) {
            this.survey.ignoreValidation = false;
            return;
          }
          if (this.survey) {
            this.survey.ignoreValidation = true;
            this.survey.nextPage();
            if (this.survey.currentPageNo === this.survey.PageCount - 1) {
              this.survey.doComplete();
            }
            this.survey.ignoreValidation = false;
          }

          return;
        }
      },
    );

    survey.getAllQuestions().forEach((question) => {
      if (question.getType() === 'member_dropdown') {
        question.onSurveyValueChanged = () => {
          this.commonService.updateSurveyMembers();
        };
      }
    });
  }

  private setupOnboardingForm(surveyJson: any): void {
    this.pages = surveyJson.pages;
    this.survey = new Model(surveyJson);

    if (this.enrollmentAnswers) {
      this.preFilledForm(this.enrollmentAnswers);
    }

    this.commonSurveySetup(this.survey);
  }

  private handleCurrentPageChange(survey: Model) {
    survey.onCurrentPageChanged.add((sender, { isNextPage, isPrevPage }) => {
      survey.ignoreValidation = false;
      if (this.stepper) {
        this.stepper.selectedIndex = survey.currentPageNo;
      }

      document.getElementById('custom_Back_btn')?.remove();
      document.getElementById('account_Create_btn')?.remove();
      const nextElement = document.getElementById('sv-nav-next');
      if (nextElement) {
        nextElement.style.display = 'block';
        nextElement.removeAttribute('title');
      }
      if (isNextPage) {
        this.currentIndex++;
        this.removeTootlTip();
      } else if (isPrevPage) {
        this.currentIndex--;
        this.removeTootlTip();
      }
    });
  }

  public addStudent() {
    this.dialog.open(AddMemberComponent, {
      width: '650px',
      panelClass: ['fullscreenpopup', 'addStudentPopup'],
      disableClose: true,
      data: false,
    });
  }

  ngOnDestroy(): void {
    if (this.enrollmentAnswersSub) {
      this.enrollmentAnswersSub.unsubscribe();
    }
  }

  public removeTootlTip(): void {
    setTimeout(() => {
      document
        .querySelectorAll(
          '.sd-btn, .sd-navigation__next-btn, .sd-navigation__prev-btn, .sd-btn--action, .sd-navigation__complete-btn,input.sd-btn.sd-navigation__prev-btn.ng-star-inserted,input.sd-btn.sd-btn--action.sd-navigation__complete-btn.ng-star-inserted,input.sd-btn.sd-navigation__next-btn.ng-star-inserted',
        )
        .forEach((element) => {
          element.removeAttribute('title');
        });
    }, 200);
  }
}
