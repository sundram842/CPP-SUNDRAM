import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { PasswordFormContext } from 'src/app/user/models/change-password-constants';
import {
  UntypedFormGroup,
  UntypedFormControl,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { noWhitespaceValidator } from '../no-white-space-validator';

@Component({
  selector: 'app-password-form',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './password-form.component.html',
  styleUrls: ['./password-form.component.scss'],
})
export class PasswordFormComponent {
  public passwordFormContext = PasswordFormContext;

  @Input({ required: true }) context!: PasswordFormContext;

  @Input({ required: false }) changeDetectorRef?: ChangeDetectorRef;

  public currentPasswordHide?: boolean = true;

  public changePasswordHide?: boolean = true;

  public confirmPasswordHide?: boolean = true;

  public rules: string[] = [
    this.translate.instant('CHANGE_PASSWORD.PASSWORD_LENGTH_INSTRUCTION'),
    this.translate.instant('CHANGE_PASSWORD.PASSWORD_CASE'),
    this.translate.instant('CHANGE_PASSWORD.PASSWORD_SYMBOL'),
  ];

  public userForm!: UntypedFormGroup;

  constructor(private readonly translate: TranslateService) {}

  ngOnInit() {
    this.prepareForm();
  }

  public prepareForm() {
    this.userForm = new UntypedFormGroup({
      password: new UntypedFormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*\\-_]).+',
          ),
          noWhitespaceValidator,
          this.passwordMatchValidator,
          this.checkDuplicatePassword,
        ],
      }),
      confirmPassword: new UntypedFormControl('', {
        validators: [Validators.required, this.passwordMatchValidator],
      }),
    });
    if (this.context === PasswordFormContext.CHANGE_PASSWORD) {
      this.userForm.addControl(
        'oldPassword',
        new UntypedFormControl('', {
          validators: [
            Validators.required,
            Validators.minLength(8),
            Validators.pattern(
              '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).+',
            ),
            noWhitespaceValidator,
            this.checkDuplicatePassword,
          ],
        }),
      );
    }
  }

  public detectFieldChanges(fieldName: string) {
    if (this.changeDetectorRef) {
      this.userForm.get(fieldName)?.updateValueAndValidity();
      this.changeDetectorRef.detectChanges();
    }
  }

  public detectChanges() {
    if (this.changeDetectorRef) {
      this.changeDetectorRef.detectChanges();
    }
  }

  public disablePaste(event: ClipboardEvent) {
    console.log(event);
    event.preventDefault();
  }

  get f() {
    return this.userForm?.controls;
  }

  private passwordMatchValidator(
    control: AbstractControl,
  ): { [key: string]: boolean } | null {
    const passwordControl = control.root.get('password');
    const confirmPasswordControl = control.root.get('confirmPassword');
    if (passwordControl?.value !== confirmPasswordControl?.value) {
      if (control === passwordControl) {
        if (!confirmPasswordControl?.hasError('passwordMismatch')) {
          confirmPasswordControl?.setErrors({ passwordMismatch: true });
        }
        return null;
      }
      return { passwordMismatch: true };
    } else {
      if (confirmPasswordControl?.hasError('passwordMismatch')) {
        confirmPasswordControl?.setErrors(null);
      }
      if (passwordControl?.hasError('passwordMismatch')) {
        passwordControl?.setErrors(null);
      }
      return null;
    }
  }

  private checkDuplicatePassword(
    control: AbstractControl,
  ): { [key: string]: boolean } | null {
    const password = control.root.get('password');
    const oldPassword = control.root.get('oldPassword');
    if (
      password?.value &&
      oldPassword?.value &&
      password?.value === oldPassword?.value
    ) {
      if (control == oldPassword) {
        if (!password?.hasError('isDuplicate')) {
          password?.setErrors({ isDuplicate: true });
        }
        return null;
      }
      return { isDuplicate: true };
    } else {
      if (password?.hasError('isDuplicate')) {
        password?.setErrors(null);
      }
      return null;
    }
  }
}
