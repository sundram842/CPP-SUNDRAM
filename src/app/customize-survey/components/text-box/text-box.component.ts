import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { SurveyFormControlComponent } from '../form-control/form-control.component';
import { AbstractControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-survey-text-box',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './text-box.component.html',
  styleUrls: ['./text-box.component.scss'],
})
export class SurveyTextBoxComponent extends SurveyFormControlComponent {
  @Input() form!: FormGroup;

  @Input() controlName!: string;

  constructor(protected readonly translateService: TranslateService) {
    super(translateService);
  }

  public isRequired(controlName: string): boolean {
    const control = this.form.get(controlName);
    if (!control || !control.validator) {
      return false;
    }
    const validator = control.validator({} as AbstractControl);
    return validator && validator.required ? true : false;
  }
}
