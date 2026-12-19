import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { LookupData } from 'src/app/global/models/global-constants';
import { SharedService } from 'src/app/shared/services/shared.service';
import { QuestionAngular } from 'survey-angular-ui';
import { Question } from 'survey-core';

import { FormErrorInput } from '../../models/form-error.model';

const CUSTOM_TYPE = 'state_dropdown';

@Component({
  selector: 'app-survey-state',
  templateUrl: './state.component.html',
  styleUrls: ['./state.component.scss'],
})
export class SurveyStateDropdownComponent
  extends QuestionAngular<StateDropdownModel>
  implements OnInit
{
  @Input({ required: true }) labelKey!: string;

  @Input({ required: false }) form?: FormGroup;

  @Input({ required: false }) controlName!: string | null;

  @Input({ required: false }) formErrors?: FormErrorInput[];
  // @Input({ required: true }) changeDetectorRef!: ChangeDetectorRef;

  selectKey: keyof LookupData = 'key';

  selectValue: keyof LookupData = 'value';

  stateOptions: LookupData[] = [];

  statesLoaded = false;

  constructor(
    public changeDetectorRef: ChangeDetectorRef,
    private lookupService: SharedService,
  ) {
    super(changeDetectorRef);
  }

  handleChange($event: any) {
    this.model.value = $event.color.hex;
  }

  ngOnInit(): void {
    this.getStates();
  }

  private getStates(): void {
    this.lookupService.getStates().subscribe((response) => {
      if (response.success && response.data) {
        this.stateOptions = response.data;
        this.statesLoaded = true;
        this.detectChanges();
      }
    });
  }

  public detectChanges(): void {
    this.changeDetectorRef.detectChanges();
  }
}

export class StateDropdownModel extends Question {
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
