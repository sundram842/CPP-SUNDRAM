import { Component, Inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { User } from 'src/app/user/models/eligible-user';
import {
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { MemberService } from '../../services/members/member.service';
import { Subscription } from 'rxjs';
import { GetUserProfileData } from 'src/app/user/data-providers/student-selection.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { noWhitespaceValidator } from '../no-white-space-validator';
import { Genders } from 'src/app/dashboard/models/appointment-constant';
import { PhoneNumberFormatPipe } from '../phone-number-format.pipe';
export interface Gender {
  value: string;
  label: string;
}
export interface EditMemberInfo {
  id: string;
  editProfileDetails: boolean;
}

@Component({
  selector: 'app-edit-member',
  standalone: true,
  providers: [DatePipe, PhoneNumberFormatPipe],
  imports: [CommonModule, SharedModule, MaterialModule],
  templateUrl: './edit-member.component.html',
  styleUrls: ['./edit-member.component.scss'],
})
export class EditMemberComponent {
  public editMemberForm!: UntypedFormGroup;

  private getMemberDetailSub!: Subscription;

  public memberDetailLoading: boolean = false;

  public updateMemberLoading: boolean = false;

  private updateMemberDetailSub!: Subscription;

  public showError: boolean = false;

  public memberDetail?: User;

  public errorMessage?: string;

  public currentDate: Date = new Date();

  public editProfileDetails?: boolean;

  public loader = false;

  public genders: Gender[] = [
    { value: Genders.MALE_VALUE, label: Genders.MALE },
    { value: Genders.FEMALE_VALUE, label: Genders.FEMALE },
    { value: Genders.NON_BINARY_VALUE, label: Genders.NON_BINARY },
    { value: Genders.TRANSGENDER_VALUE, label: Genders.TRANSGENDER },
    { value: Genders.NOT_TO_DISCLOSE_VALUE, label: Genders.NOT_TO_DISCLOSE },
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: EditMemberInfo,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
    private memberService: MemberService,
    private dialogRef: MatDialogRef<EditMemberComponent>,
    private phoneNumberFormatPipe: PhoneNumberFormatPipe,
  ) {}

  public ngOnInit() {
    this.editProfileDetails = this.data.editProfileDetails;
    this.getMemberDetails();
    this.editMemberInfoForm();
  }

  public editMemberInfoForm(): void {
    this.editMemberForm = new UntypedFormGroup({
      firstName: new UntypedFormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
        // noWhitespaceValidator,
        Validators.pattern('[a-zA-Z]+(\\s+[a-zA-Z]+)*'),
      ]),
      lastName: new UntypedFormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
        //noWhitespaceValidator,
        Validators.pattern('[a-zA-Z]+(\\s+[a-zA-Z]+)*'),
      ]),
      gender: new UntypedFormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
        noWhitespaceValidator,
        Validators.pattern('^[A-Za-z]+$'),
      ]),
      dob: new UntypedFormControl('', [Validators.required]),
      mobile: new UntypedFormControl('', [
        Validators.required,
        Validators.minLength(14),
        Validators.maxLength(14),
        noWhitespaceValidator,
        Validators.pattern('^\\(\\d{3}\\)-\\d{3}-\\d{4}$'),
      ]),
    });
  }

  private getMemberDetails(): void {
    this.memberDetailLoading = true;
    this.getMemberDetailSub = this.memberService
      .getMemberDetail(this.data.id)
      .subscribe({
        next: (res: GetUserProfileData) => {
          if (res?.success && res?.user) {
            this.showError = false;
            this.memberDetail = res?.user;
            this.setValue(this.memberDetail);
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
            this.errorMessage = res.message;
          }
          this.memberDetailLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private setValue(member: User) {
    this.editMemberForm.controls.firstName.setValue(member.firstName);
    this.editMemberForm.controls.lastName.setValue(member.lastName);
    this.editMemberForm.controls.gender.setValue(member.gender);
    //const dob = this.datePipe.transform(member.dob, 'MM/dd/yyyy');
    this.editMemberForm.controls.dob.setValue(member.dob);
    const formattedContact = this.phoneNumberFormatPipe.transform(
      member.contactNumber,
    );
    this.editMemberForm.controls.mobile.setValue(formattedContact);
  }

  public updateMember() {
    this.updateMemberLoading = true;
    const editData: User = this.editMemberForm.value;

    // const batchId = this.data?.toString()?? '';
    this.updateMemberDetailSub = this.memberService
      .updateMemberDetail(editData, this.data.id)
      .subscribe({
        next: (response: GetUserProfileData) => {
          if (response.success) {
            this.snackBar.open(
              this.translate.instant('MEMBERS.MEMBER_UPDATED_SUCCESSFULLY'),
              this.translate.instant('GLOBAL.OK'),
              { duration: 5000 },
            );
            this.dialogRef.close(true);
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('GLOBAL.OK'),
              { duration: 5000 },
            );
            this.showError = true;
          }
          this.updateMemberLoading = false;
        },
        error(err) {
          console.log(err);
        },
      });
  }

  public get f() {
    return this.editMemberForm?.controls;
  }

  public onInputKeyDown(event: KeyboardEvent): void {
    if (
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !event.shiftKey &&
      ![37, 38, 39, 40, 9].includes(event.keyCode) // Arrow keys and Tab key
    ) {
      event.preventDefault();
    }
  }

  public ngOnDestroy() {
    if (this.getMemberDetailSub) {
      this.getMemberDetailSub.unsubscribe();
    }
    if (this.updateMemberDetailSub) {
      this.updateMemberDetailSub.unsubscribe();
    }
  }
}
