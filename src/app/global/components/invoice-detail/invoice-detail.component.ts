import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  InvoiceService,
  InvoiceDetailsResponse,
} from '../../services/invoice-service/invoice.service';
import { InvoiceDetails } from '../../models/invoice-details';
import {
  EnrollmentQuestionAndAnswers,
  EnrollmentStatus,
  Invoice,
} from 'src/app/dashboard/models/appointment-constant';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { Items } from '../../models/invoice-item';
import { Plan } from 'src/app/batch/models/plan';
import { LookupData, MemberBasicInfo } from '../../models/global-constants';
import { User } from 'src/app/user/models/eligible-user';
import { SharedService } from 'src/app/shared/services/shared.service';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-invoice-detail',
  standalone: true,
  imports: [CommonModule, MaterialModule, TranslateModule],
  templateUrl: './invoice-detail.component.html',
  styleUrls: ['./invoice-detail.component.scss'],
})
export class InvoiceDetailComponent {
  public invoiceLoader?: boolean;

  public invoiceDetails?: InvoiceDetails;

  public enrollmentAnswers?: any;

  public enrollmentQuestions?: any;

  public showDetailError?: boolean;

  public detailErrorMessage?: string;

  public items?: Items[];

  public status = EnrollmentStatus;

  public registrationItems?: Items[];

  public plan?: Plan;

  public displayPlan: boolean = false;

  public invoice = Invoice;

  public enrollmentText = EnrollmentQuestionAndAnswers;

  public invoiceLength: number = 0;

  private invoiceDetailSub!: Subscription;

  private getMemberListSub!: Subscription;

  private getEnrollmentQuestionsSub!: Subscription;

  private getEnrollmentAnswersSub!: Subscription;

  public defaultItemTitle?: string;

  public medicalDetailTitle?: string;

  public allergyTitleArr?: any;

  public guardianTitleArr?: any;

  public medicalHistoryTitle?: string;

  public guardianTitle?: string;

  public firstGuardianTitle?: string;

  public secondGuardianTitle?: string;

  public emergencyContactTitle?: string;

  public memberDetailLoading: boolean = false;

  public showError: boolean = false;

  public memberProfileContext = MemberBasicInfo;

  public errorMessage?: string;

  public memberDetail?: User;

  public memberDetailArr?: User[] = [];

  public memberOptions: LookupData[] = [];

  public guardian1!: string;

  public guardian2!: string;

  public emergencyContact!: string;

  public relation1?: string;

  public relation2?: string;

  public displayedItemsCounter = 0;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,
    private invoiceService: InvoiceService,
    private lookupService: SharedService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {}

  ngOnInit() {
    this.getInvoiceDetails();
  }

  private getInvoiceDetails() {
    this.invoiceLoader = true;
    this.invoiceDetailSub = this.invoiceService
      .getInvoiceDetails(this.data)
      .subscribe({
        next: (res: InvoiceDetailsResponse) => {
          if (res?.success) {
            this.invoiceDetails = res?.responseData;
            this.displayPlanItems();
          } else {
            this.showDetailError = true;
            this.detailErrorMessage = res.message;
          }
          this.invoiceLoader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public detailTabChanged(event: MatTabChangeEvent) {
    if (event.index === 1 && this.invoiceDetails?.orderId) {
      this.getEnrollmentQuestions(this.invoiceDetails?.orderId);
      this.getEnrollmentAnswers(this.invoiceDetails?.orderId);
    } else {
      this.getInvoiceDetails();
    }
  }

  public getEnrollmentAnswers(orderId: string) {
    this.invoiceLoader = true;
    this.getEnrollmentAnswersSub = this.invoiceService
      .getEnrollmentAnswers(orderId)
      .subscribe({
        next: (res: any) => {
          if (res?.success) {
            this.enrollmentAnswers = res?.responseData;
            console.log(this.enrollmentAnswers);
            this.getMembersList();
          } else {
            // this.showDetailError = true;
            this.detailErrorMessage = res.message;
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
          this.invoiceLoader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public getAnswerDetails() {
    if (
      this.enrollmentAnswers &&
      this.enrollmentAnswers.emergencyContact &&
      this.memberOptions
    ) {
      const emergencyContactId = this.enrollmentAnswers.emergencyContact;
      const guardian1Id = this.enrollmentAnswers.guardian1;
      const guardian2Id = this.enrollmentAnswers.guardian2;
      this.relation1 = this.enrollmentAnswers.relation1;
      this.relation2 = this.enrollmentAnswers.relation2;
      const emergencyContact = this.memberOptions.find(
        (item) => item.key === emergencyContactId,
      );
      const guardian1 = this.memberOptions.find(
        (item) => item.key === guardian1Id,
      );
      const guardian2 = this.memberOptions.find(
        (item) => item.key === guardian2Id,
      );
      if (emergencyContact) {
        this.emergencyContact = emergencyContact?.value;
      }
      if (guardian1) {
        this.guardian1 = guardian1?.value;
      }
      if (guardian2) {
        this.guardian2 = guardian2?.value;
      }
    }
  }

  private getMembersList(): void {
    this.invoiceLoader = true;
    this.getMemberListSub = this.lookupService
      .getMembersList()
      .subscribe((response) => {
        if (response.success && response.data) {
          this.memberOptions = response.data;
          this.getAnswerDetails();
        } else {
          this.showError = true;
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
        }
      });
    this.invoiceLoader = false;
  }

  public getEnrollmentQuestions(orderId: string) {
    this.invoiceLoader = true;
    this.getEnrollmentQuestionsSub = this.invoiceService
      .getEnrollmentQuestions(orderId)
      .subscribe({
        next: (res: any) => {
          if (res?.success) {
            this.enrollmentQuestions = res?.responseData;
            if (this.enrollmentQuestions?.enrollmentQuestions?.pages) {
              this.enrollmentQuestionsData(
                this.enrollmentQuestions?.enrollmentQuestions?.pages,
              );
            }
          } else {
            // this.showDetailError = true;
            this.detailErrorMessage = res.message;
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
          this.invoiceLoader = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public enrollmentQuestionsData(enrollmentQuestions: any) {
    if (enrollmentQuestions) {
      const enrollmentQuestionPageTitle = enrollmentQuestions?.find(
        (item: any) =>
          item.type === EnrollmentQuestionAndAnswers.MEDICAL_DETAILS,
      );
      this.medicalDetailTitle = enrollmentQuestionPageTitle.title;
      const enrollAllergyTitleObject =
        enrollmentQuestionPageTitle.elements?.find(
          (item: any) =>
            item.title === EnrollmentQuestionAndAnswers.FILL_IN_DETAILS,
        );

      const enrollAllergyTitle = enrollAllergyTitleObject.elements?.filter(
        (item: any) =>
          item.name === EnrollmentQuestionAndAnswers.ALLERGIES_COMMENT ||
          item.name === EnrollmentQuestionAndAnswers.MEDICAL_HISTORY_COMMENT,
      );
      this.allergyTitleArr = enrollAllergyTitle;
    }
    const enrollmentQuestionPageGuardianTitle = enrollmentQuestions?.find(
      (item: any) =>
        item.type === EnrollmentQuestionAndAnswers.GUARDIAN_DROPDOWN,
    );
    this.guardianTitle = enrollmentQuestionPageGuardianTitle.title;

    const enrollmentGuardiansObject =
      enrollmentQuestionPageGuardianTitle.elements.find(
        (item: any) =>
          item.name === EnrollmentQuestionAndAnswers.REFERRAL_PANEL,
      );
    const guardianTitleArr = enrollmentGuardiansObject.elements.filter(
      (item: any) =>
        item.name === EnrollmentQuestionAndAnswers.GUARDIAN_1 ||
        item.name === EnrollmentQuestionAndAnswers.GUARDIAN_2 ||
        item.name === EnrollmentQuestionAndAnswers.EMERGENCY_CONTACT_NAME,
    );
    this.guardianTitleArr = guardianTitleArr;
  }

  public displayPlanItems() {
    const items = this.invoiceDetails?.items?.filter(
      (item) =>
        item.default === false &&
        item.itemType !== EnrollmentQuestionAndAnswers.REGISTRATION,
    );

    const registrationItem = this.invoiceDetails?.items?.filter(
      (item) => item.itemType === EnrollmentQuestionAndAnswers.REGISTRATION,
    );

    const plans = this.invoiceDetails?.items?.filter(
      (item) => item?.plan && Object.keys(item?.plan).length > 0,
    );
    if (plans) {
      this.displayPlan = true;
      this.plan = plans[0]?.plan;
    }
    this.defaultItemTitle =
      this.invoiceDetails?.items?.filter(
        (item) =>
          item.default &&
          item.itemType !== EnrollmentQuestionAndAnswers.REGISTRATION,
      )[0]?.title || items?.[0]?.title;
    this.registrationItems = registrationItem;
  }

  public ngOnDestroy() {
    if (this.invoiceDetailSub) {
      this.invoiceDetailSub.unsubscribe();
    }
    if (this.getMemberListSub) {
      this.getMemberListSub.unsubscribe();
    }
    if (this.getEnrollmentAnswersSub) {
      this.getEnrollmentAnswersSub.unsubscribe();
    }
    if (this.getEnrollmentQuestionsSub) {
      this.getEnrollmentQuestionsSub.unsubscribe();
    }
  }
}
