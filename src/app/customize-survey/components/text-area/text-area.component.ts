import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { SurveyFormControlComponent } from '../form-control/form-control.component';

@Component({
  selector: 'app-survey-text-area',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './text-area.component.html',
  styleUrls: ['./text-area.component.scss'],
})
export class SurveyTextAreaComponent extends SurveyFormControlComponent {
  constructor(protected readonly translateService: TranslateService) {
    super(translateService);
  }
}
