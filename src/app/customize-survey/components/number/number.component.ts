import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { SurveyFormControlComponent } from '../form-control/form-control.component';

@Component({
  selector: 'app-survey-number',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './number.component.html',
  styleUrls: ['./number.component.scss'],
})
export class SurveyNumberComponent extends SurveyFormControlComponent {
  constructor(protected readonly translateService: TranslateService) {
    super(translateService);
  }
}
