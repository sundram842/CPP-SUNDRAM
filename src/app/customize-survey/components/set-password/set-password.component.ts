import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { PasswordFormComponent } from 'src/app/global/components/password-form/password-form.component';
import { PasswordFormContext } from 'src/app/user/models/change-password-constants';
import { QuestionAngular } from 'survey-angular-ui';
import { Question, Serializer, SurveyError } from 'survey-core';

const CUSTOM_TYPE = 'set_password';

@Component({
  selector: 'app-survey-set-password',
  templateUrl: './set-password.component.html',
  styleUrls: ['./set-password.component.scss'],
})
export class SurveySetPasswordComponent
  extends QuestionAngular<SetPasswordModel>
  implements OnInit, AfterViewInit, OnDestroy
{
  public passwordFormContext = PasswordFormContext;

  @ViewChild('passwordForm', { static: true })
  passwordFormCmpt!: PasswordFormComponent;

  userEmail: string | null | undefined;

  valueSub?: Subscription;

  constructor(public changeDetectorRef: ChangeDetectorRef) {
    super(changeDetectorRef);
    const { email } = window.history.state;
    this.userEmail = email.toLowerCase();
  }

  validateValueCallback = () => {
    if (!this.passwordFormCmpt.userForm?.touched) {
      this.passwordFormCmpt.userForm?.markAllAsTouched();
      this.passwordFormCmpt.userForm?.updateValueAndValidity();
    }
    if (this.passwordFormCmpt.userForm.invalid) {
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
    this.valueSub = this.passwordFormCmpt.userForm?.valueChanges.subscribe(
      (data) => {
        this.model.value = data;
      },
    );
    this.model.validateValueCallback = this.validateValueCallback;
  }

  ngAfterViewInit(): void {
    this.passwordFormCmpt.userForm.patchValue(this.model.value);
    if (!this.valueSub) {
      this.valueSub = this.passwordFormCmpt.userForm?.valueChanges.subscribe(
        (data) => {
          this.model.value = data;
        },
      );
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

export class SetPasswordModel extends Question {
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

// Add question type metadata for further serialization into JSON
Serializer.addClass(
  CUSTOM_TYPE,
  [
    // {
    //   name: 'colorPickerType',
    //   default: 'Slider',
    //   choices: ['Slider', 'Sketch', 'Compact'],
    //   category: 'general',
    //   visibleIndex: 2, // After the Name and Title
    // },
    // {
    //   name: 'disableAlpha:boolean',
    //   dependsOn: 'colorPickerType',
    //   visibleIf: function (obj: { colorPickerType: string }) {
    //     return obj.colorPickerType === 'Sketch';
    //   },
    //   category: 'general',
    //   visibleIndex: 3, // After the Name, Title, and Color Picker type
    // },
  ],
  function () {
    return new SetPasswordModel('');
  },
  'question',
);
