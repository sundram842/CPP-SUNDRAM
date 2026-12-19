import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { QuestionAngular } from 'survey-angular-ui';
import { Question, SurveyError } from 'survey-core';
import { FormErrorInput } from '../../models/form-error.model';
import { onlyWhitespaceValidator } from 'src/app/global/components/no-white-space-validator';

const CUSTOM_TYPE = 'address';

@Component({
  selector: 'app-survey-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.scss'],
})
export class SurveyAddressComponent
  extends QuestionAngular<AddressModel>
  implements OnInit, AfterViewInit, OnDestroy
{
  public addressForm!: FormGroup;

  // Array of states (just an example, replace with actual states)
  public states = ['State 1', 'State 2', 'State 3' /* ... */];

  private valueSub!: Subscription;

  public postalCodeErrors: FormErrorInput[] = [
    {
      errorKey: 'required',
      errorTextKey: 'ADDRESS_ZIP',
    },
    {
      errorKey: 'pattern',
      errorTextKey: 'ADDRESS_ZIP_INVALID',
    },
  ];

  public addressLine1Errors: FormErrorInput[] = [
    {
      errorKey: 'required',
      errorTextKey: 'ADDRESS_LINE1',
    },
    {
      errorKey: 'whitespace',
      errorTextKey: 'ADDRESS_LINE1',
    },
    {
      errorKey: 'minlength',
      errorTextKey: 'ADDRESS_LINE1',
    },
  ];

  public addressLine2Errors: FormErrorInput[] = [
    {
      errorKey: 'whitespace',
      errorTextKey: 'ADDRESS_LINE2',
    },
  ];

  public cityErrors: FormErrorInput[] = [
    {
      errorKey: 'required',
      errorTextKey: 'ADDRESS_CITY',
    },
    {
      errorKey: 'whitespace',
      errorTextKey: 'ADDRESS_CITY',
    },
    {
      errorKey: 'minlength',
      errorTextKey: 'ADDRESS_CITY',
    },
  ];

  public stateError: FormErrorInput[] = [
    {
      errorKey: 'required',
      errorTextKey: 'ADDRESS_STATE',
    },
    {
      errorKey: 'invalidOption',
      errorTextKey: 'ADDRESS_STATE',
    },
  ];

  constructor(
    private formBuilder: FormBuilder,
    public changeDetectorRef: ChangeDetectorRef,
    private translateService: TranslateService,
  ) {
    super(changeDetectorRef);
  }

  validateValueCallback = () => {
    // if (!this.addressForm.touched) {
    //   this.addressForm.markAllAsTouched();
    //   this.addressForm.updateValueAndValidity();
    // }
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      this.addressForm.updateValueAndValidity();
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

  ngOnInit(): void {
    this.addressForm = this.formBuilder.group({
      addressLine1: [
        '',
        [Validators.required, onlyWhitespaceValidator, Validators.minLength(3)],
      ],
      addressLine2: ['', [onlyWhitespaceValidator]],
      city: [
        '',
        [Validators.required, onlyWhitespaceValidator, Validators.minLength(3)],
      ],
      state: ['', [Validators.required]],
      postalCode: [
        '',
        [
          Validators.required,
          onlyWhitespaceValidator,
          Validators.pattern(/^\d{5}(-\d{4})?$/),
        ],
      ],
    });
    this.valueSub = this.addressForm.valueChanges.subscribe((data) => {
      for (const key in data) {
        if (key === 'state') {
          data[key] = data[key]?.key as string;
        }
        if (data[key]) {
          data[key] = (data[key] as string).trim();
        }
      }
      this.model.value = data;
    });
    this.model.validateValueCallback = this.validateValueCallback;
    this.addressForm.statusChanges.subscribe(() => {
      this.changeDetectorRef.detectChanges();
    });
  }

  public translate(key: string): string {
    return this.translateService.instant(key);
  }

  public getRequiredMsg(label: string): string {
    return this.translateService.instant('GLOBAL.REQUIRED_FORM_ERROR', {
      label: this.translateService.instant(`ONBOARDING.${label}`),
    });
  }

  public detectFieldChanges(fieldName: string) {
    if (this.changeDetectorRef) {
      this.addressForm.get(fieldName)?.updateValueAndValidity();
      this.changeDetectorRef.detectChanges();
    }
  }

  ngAfterViewInit(): void {
    this.addressForm.patchValue(this.model.value);
    if (!this.valueSub) {
      this.valueSub = this.addressForm.valueChanges.subscribe((data) => {
        this.model.value = data;
      });
    }
    if (!this.model.validateValueCallback) {
      this.model.validateValueCallback = this.validateValueCallback;
    }
  }

  ngOnDestroy(): void {
    if (this.valueSub) {
      this.valueSub.unsubscribe();
    }
  }
}

export class AddressModel extends Question {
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
