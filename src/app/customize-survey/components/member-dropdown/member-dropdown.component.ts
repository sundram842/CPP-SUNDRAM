import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LookupData } from 'src/app/global/models/global-constants';
import { SharedService } from 'src/app/shared/services/shared.service';
import { QuestionAngular } from 'survey-angular-ui';
import { Question, SurveyError } from 'survey-core';
import { FormErrorInput } from '../../models/form-error.model';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';

const CUSTOM_TYPE = 'member_dropdown';

@Component({
  selector: 'app-survey-member-dropdown',
  templateUrl: './member-dropdown.component.html',
  styleUrls: ['./member-dropdown.component.scss'],
})
export class SurveyMemberDropdownComponent
  extends QuestionAngular<MemberDropdownModel>
  implements OnInit
{
  @Input({ required: true }) labelKey: string = 'MEMBER';

  @Input({ required: false }) form?: FormGroup;

  @Input({ required: false }) controlName!: string | null;

  @Input({ required: false }) formErrors?: FormErrorInput[];
  // @Input({ required: true }) changeDetectorRef!: ChangeDetectorRef;

  public selectKey: keyof LookupData = 'key';

  public selectValue: keyof LookupData = 'value';

  private memberOptions: LookupData[] = [];

  public membersLoaded = false;

  private memberSelections: any = {};

  public filteredOptions: LookupData[] = [];

  constructor(
    public changeDetectorRef: ChangeDetectorRef,
    private lookupService: SharedService,
    private readonly commonService: CommonService,
  ) {
    super(changeDetectorRef);
  }

  handleChange($event: any) {
    this.model.value = $event.color.hex;
  }

  ngOnInit(): void {
    if (!this.form || !this.controlName) {
      this.controlName = 'member';
      this.form = new FormGroup({
        member: new FormControl(this.model.value),
      });
    }
    this.subscribeToUpdatedMembersData();
    this.subscribeToMemberUpdates();

    // this.model.isRequired
    this.getMembersList();
    const formControl = this.form?.get(
      this.controlName as string,
    ) as FormControl;
    if (this.model.isRequired) {
      formControl.addValidators([Validators.required]);
    }
    formControl.valueChanges.subscribe((data: LookupData) => {
      this.model.value = data?.key;
    });
    this.model.validateValueCallback = this.validateValueCallback;
    this.form?.statusChanges.subscribe(() => {
      this.changeDetectorRef.detectChanges();
    });
  }

  private subscribeToUpdatedMembersData() {
    this.commonService.getMembersData().subscribe((data) => {
      this.memberOptions = data;
      this.updatefilteredOptions();
    });
  }

  private subscribeToMemberUpdates(): void {
    this.commonService.getSurveyMemberUpdates().subscribe(() => {
      let fields: string[] = [];
      switch (this.model.name) {
        case 'guardian1':
          fields = ['guardian2'];
          break;

        case 'guardian2':
          fields = ['guardian1'];
          break;

        case 'emergencyContact':
          fields = [];
          break;
      }
      fields.forEach((field) => {
        this.memberSelections[field] =
          this.surveyModel.getQuestionByName(field)?.value;
      });
      this.updatefilteredOptions();
    });
  }

  private updatefilteredOptions(): void {
    this.filteredOptions = this.memberOptions.filter(
      (e) => !Object.values(this.memberSelections).includes(e.key),
    );
    this.detectChanges();
  }

  validateValueCallback = () => {
    if (!this.form?.touched) {
      this.form?.markAllAsTouched();
      this.form?.updateValueAndValidity();
    }
    if (this.form?.invalid) {
      const error = new SurveyError('CHANGE_PASSWORD.PASSWORD_ERROR');
      error.visible = false;
      return error;
    } else {
      const error = new SurveyError();
      error.visible = false;
      this.model.clearErrors();
      return error;
    }
  };

  private getMembersList(): void {
    this.lookupService.getMembersList().subscribe((response) => {
      if (response.success && response.data) {
        this.memberOptions = response.data;
        this.filteredOptions = response.data;
        this.membersLoaded = true;
        this.detectChanges();
        this.updateMembersData();
      }
    });
  }

  public getupdatedMembersList() {
    this.getMembersList();
  }

  private updateMembersData() {
    this.commonService.updateMembersData(this.memberOptions);
  }

  public detectChanges(): void {
    this.changeDetectorRef.detectChanges();
  }
}

export class MemberDropdownModel extends Question {
  getType() {
    return CUSTOM_TYPE;
  }

  //   get colorPickerType() {
  //     return this.getPropertyValue("colorPickerType");
  //   }
  //   set colorPickerType(val) {
  //     this.setPropertyValue("colorPickerType", val);
  //   }

  //   get disableAlpha() {
  //     return this.getPropertyValue("disableAlpha");
  //   }
  //   set disableAlpha(val) {
  //     this.setPropertyValue("disableAlpha", val);
  //   }
}
