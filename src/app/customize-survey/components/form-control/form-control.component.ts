import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { FormErrorInput } from '../../models/form-error.model';

@Component({
  selector: 'app-form-control',
  templateUrl: './form-control.component.html',
  styleUrls: ['./form-control.component.scss'],
})
export class SurveyFormControlComponent {
  @Input({ required: true }) labelKey!: string;

  @Input({ required: false }) noLabel = false;

  @Input({ required: false }) form?: FormGroup;

  @Input({ required: false }) controlName!: string | null;

  @Input({ required: false }) formErrors?: FormErrorInput[];

  @Input({ required: true }) changeDetectorRef!: ChangeDetectorRef;

  constructor(protected readonly translateService: TranslateService) {}

  public getRequiredMsg(): string {
    return this.translateService.instant('GLOBAL.REQUIRED_FORM_ERROR', {
      label: this.translateService.instant(`ONBOARDING.${this.labelKey}`),
    });
  }

  public getWhiteSpaceErrorMsg(): string {
    return this.translateService.instant('GLOBAL.WHITESPACE_FORM_ERROR', {
      label: this.translateService.instant(`ONBOARDING.${this.labelKey}`),
    });
  }

  public getMinLengthErrorMsg(): string {
    return this.translateService.instant('GLOBAL.MIN_LENGTH', {
      label: this.translateService.instant(`ONBOARDING.${this.labelKey}`),
    });
  }

  public detectChanges(): void {
    if (this.changeDetectorRef) {
      if (this.form && this.controlName) {
        this.form.get(this.labelKey)?.updateValueAndValidity();
      }
      this.changeDetectorRef.detectChanges();
    }
  }
}
