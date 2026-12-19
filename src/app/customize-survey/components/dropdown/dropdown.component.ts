import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { SurveyFormControlComponent } from '../form-control/form-control.component';
import { ViewChild, ElementRef } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';
import { AddMemberComponent } from 'src/app/user/components/add-member/add-member.component';
import { MatDialog } from '@angular/material/dialog';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';
import {
  SettingResponse,
  SettingService,
} from 'src/app/global/services/setting.service';
import { SettingsEnum } from 'src/app/global/models/global-constants';
import { MatSnackBar } from '@angular/material/snack-bar';
export interface Option {
  key: string;
  value: string;
}

@Component({
  selector: 'app-survey-dropdown',
  standalone: true,
  imports: [CommonModule, SharedModule, AsyncPipe],
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
})
export class SurveyDropdownComponent<T extends Option>
  extends SurveyFormControlComponent
  implements OnChanges
{
  value: string = '';

  // filteredOptions!: T[];
  focusIn: boolean = false;

  @Input({ required: true }) selectKey!: keyof T;

  @Input({ required: true }) selectValue!: keyof T;

  @Input({ required: true }) options!: T[];

  @Input({ required: false }) addMember?: boolean;

  @Output() updateList = new EventEmitter();

  @ViewChild('inputField') inputField!: ElementRef;

  @ViewChild(MatAutocompleteTrigger) autocomplete!: MatAutocompleteTrigger;

  private getAdminPermissionSub?: Subscription;

  constructor(
    protected readonly translateService: TranslateService,
    private dialog: MatDialog,
    private readonly settingService: SettingService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {
    super(translateService);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.selectKey && changes.selectValue && changes.options) {
      const options = changes.options.currentValue;
      if (!Array.isArray(options)) {
        throw new Error('invalid_options');
      }
      for (let option of options) {
        const formControl = (changes.form?.currentValue as FormGroup)?.get(
          changes.controlName?.currentValue,
        ) as FormControl;
        if (option[changes.selectKey?.currentValue] == formControl?.value) {
          formControl?.setValue(option);
        }
        if (!(changes.selectKey.currentValue in option)) {
          throw new Error(
            `invalid_dropdown_key: ${changes.selectKey.currentValue}`,
          );
        }
      }
      // this.filteredOptions = [...changes.options.currentValue];
    }
    this.updateOptions();
    this.detectChanges();
  }

  public onInputBlur() {
    const control = this.form?.get(this.controlName as string) as FormControl;
    if (
      control?.value &&
      this.options.findIndex(
        (option: Option) =>
          option?.key === control?.value?.key &&
          option?.value === control?.value?.value,
      ) === -1
    ) {
      control.setErrors({ invalidOption: true });
    } else if (!control?.value) {
      control?.setErrors({ required: true });
    } else {
      control?.setErrors(null);
    }
  }

  onSelectItem(item: T): void {
    this.value = item[this.selectValue] as string;
    this.detectChanges();
  }

  filteredOptions!: Observable<T[]>;

  ngOnInit() {
    this.updateOptions();
  }

  public getAdminPermission() {
    this.getAdminPermissionSub = this.settingService
      .getSettingDetails(SettingsEnum.SHOWREFFERAL)
      .subscribe({
        next: (res: SettingResponse) => {
          if (res?.success) {
            this.addNewMember(res?.status ?? false);
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('GLOBAL.OK'),
              { duration: 5000 },
            );
          }
        },
        error(err) {
          console.log(err);
        },
      });
  }

  private updateOptions(): void {
    const formControl = this.form?.get(
      this.controlName as string,
    ) as FormControl;
    this.filteredOptions = formControl.valueChanges.pipe(
      startWith(formControl.value || ''),
      map((value) => this._filter(value || '')),
    );
  }

  get control(): FormControl {
    return this.form?.get(this.controlName as string) as FormControl;
  }

  public displayFn(value: any): string {
    return value ? (value.value as string) : '';
  }

  private _filter(value: T): T[] {
    const filterValue =
      typeof value === 'string'
        ? value
        : (value[this.selectKey] as string).toLowerCase();

    return this.options.filter(
      (option) =>
        (option[this.selectValue] as string)
          .toLowerCase()
          .includes(filterValue.toLowerCase()) ||
        (option[this.selectKey] as string)
          .toLowerCase()
          .includes(filterValue.toLowerCase()),
    );
  }

  public addNewMember(isReferralCode: boolean): void {
    this.dialog
      .open(AddMemberComponent, {
        width: '650px',
        panelClass: isReferralCode
          ? ['fullscreenpopup', 'addStudentPopup']
          : ['addStudentPopupNew'],
        data: isReferralCode,
      })
      .afterClosed()
      .subscribe((data: boolean) => {
        if (data) {
          this.updateList.emit(data);
        }
        this.autocomplete.closePanel();
      });
  }

  public ngOnDestroy() {
    if (this.getAdminPermissionSub) {
      this.getAdminPermissionSub.unsubscribe();
    }
  }
}
