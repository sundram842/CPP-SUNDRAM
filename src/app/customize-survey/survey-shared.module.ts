import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SurveyAddressComponent } from './components/address/address.component';
import { SurveySetPasswordComponent } from './components/set-password/set-password.component';
import { SurveyStateDropdownComponent } from './components/state/state.component';
import { SharedModule } from '../shared/shared.module';
import { PasswordFormComponent } from '../global/components/password-form/password-form.component';
import { SurveyTextBoxComponent } from './components/text-box/text-box.component';
import { SurveyDropdownComponent } from './components/dropdown/dropdown.component';
import { SurveyTextAreaComponent } from './components/text-area/text-area.component';
import { SurveyMemberDropdownComponent } from './components/member-dropdown/member-dropdown.component';
import { SurveyNumberComponent } from './components/number/number.component';
import { CommonService } from '../global/shared/data-providers/common.service';

@NgModule({
  declarations: [
    SurveyAddressComponent,
    SurveySetPasswordComponent,
    SurveyStateDropdownComponent,
    SurveyMemberDropdownComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    PasswordFormComponent,
    SurveyTextBoxComponent,
    SurveyTextAreaComponent,
    SurveyDropdownComponent,
    SurveyNumberComponent,
  ],
  exports: [
    SurveyNumberComponent,
    SurveyDropdownComponent,
    SurveyTextBoxComponent,
    SurveyTextAreaComponent,
    SurveyAddressComponent,
    SurveyStateDropdownComponent,
    SurveySetPasswordComponent,
  ],
  providers: [CommonService],
})
export class SurveySharedModule {}
