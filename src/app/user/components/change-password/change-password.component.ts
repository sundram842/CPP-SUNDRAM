import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import {
  AbstractControl,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { noWhitespaceValidator } from '../../../global/components/no-white-space-validator';
import {
  ChangePasswordResponse,
  StudentSelectionService,
} from '../../data-providers/student-selection.service';
import { MatSnackBar } from '@angular/material/snack-bar';

import { ActivatedRoute, Router } from '@angular/router';
import {
  PasswordFormContext,
  PasswordErrorMessage,
} from '../../models/change-password-constants';
import { SessionService } from '../../../global/services/session-service/session.service';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../shared/shared.module';
import {
  LoginService,
  PasswordResponse,
} from '../../../global/services/forgot-service/forgot.service';
import { Subscription } from 'rxjs';
import { PasswordFormComponent } from '../../../global/components/password-form/password-form.component';
import { ErrorMessage } from 'src/app/global/services/forgot-constant';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, SharedModule, PasswordFormComponent],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent {
  public pageContext = PasswordFormContext;

  public currentPasswordHide?: boolean = true;

  public changePasswordHide?: boolean = true;

  public confirmPasswordHide?: boolean = true;

  @ViewChild('passwordFormCmpt') passwordFormCmpt!: PasswordFormComponent;

  public rules: string[] = [
    this.translate.instant('CHANGE_PASSWORD.PASSWORD_SYMBOL'),
    this.translate.instant('CHANGE_PASSWORD.PASSWORD_LENGTH_INSTRUCTION'),
    this.translate.instant('CHANGE_PASSWORD.PASSWORD_CASE'),
  ];

  public userForm!: UntypedFormGroup;

  private loginSub!: Subscription;

  @Input({ required: false }) context!: PasswordFormContext;

  @Output() closeDialog = new EventEmitter();

  private errorMessage = ErrorMessage;

  constructor(
    private readonly translate: TranslateService,
    private readonly userService: StudentSelectionService,
    private readonly snackBar: MatSnackBar,
    private readonly router: Router,
    private readonly sessionService: SessionService,
    private loginService: LoginService,
    private readonly matSnackBar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.prepareForm();
  }

  public prepareForm() {
    this.userForm = new UntypedFormGroup({
      oldPassword: new UntypedFormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).+',
          ),
          noWhitespaceValidator,
        ],
      }),
      password: new UntypedFormControl('', {
        validators: [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).+',
          ),
          noWhitespaceValidator,
        ],
      }),
      confirmPassword: new UntypedFormControl('', {
        validators: [Validators.required, this.passwordMatchValidator],
      }),
    });
  }

  get f() {
    return this.userForm?.controls;
  }

  private passwordMatchValidator(
    control: AbstractControl,
  ): { [key: string]: boolean } | null {
    const password = control.root.get('password')?.value;
    const confirmPassword = control.root.get('confirmPassword')?.value;
    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  }

  get enablePasswordBtn() {
    if (
      this.userForm.get('password')?.valid &&
      this.userForm.get('confirmPassword')?.valid
    ) {
      return true;
    } else {
      return false;
    }
  }

  private changePassword(): void {
    const oldPassword = this.passwordFormCmpt?.userForm?.value?.oldPassword;
    const newPassword = this.passwordFormCmpt?.userForm?.value?.confirmPassword;
    this.loginSub = this.userService
      .changePassword(oldPassword, newPassword)
      .subscribe((res: ChangePasswordResponse) => {
        if (res.success && res?.passwordResponse) {
          const accessToken = res?.passwordResponse.tokens?.access?.token;
          const refreshToken = res?.passwordResponse.tokens?.refresh?.token;
          this.sessionService.storeTokenInLocalStorage(
            accessToken,
            refreshToken,
          );
          this.closeDialog.emit();
          if (res?.message) {
            this.openSnackBar(res?.message);
            // this.router.navigate(['/login']);
          }
        } else {
          if (res?.message === PasswordErrorMessage.INVALID_PASSWORD) {
            this.openSnackBar(
              this.translate.instant('CHANGE_PASSWORD.PASSWORD_SAME_ERR'),
            );
          } else if (res?.message === PasswordErrorMessage.PASSWORD_MATCH) {
            this.openSnackBar(
              this.translate.instant('CHANGE_PASSWORD.OLD_PASSWORD_NOT_MATCH'),
            );
          } else {
            this.openSnackBar(this.translate.instant('GLOBAL.ERROR'));
          }
        }
      });
  }

  public submitPassword() {
    if (this.context === PasswordFormContext.CHANGE_PASSWORD) {
      this.changePassword();
    } else {
      this.addNewPassword();
    }
  }

  public addNewPassword(): void {
    const password = this.passwordFormCmpt?.userForm?.value?.password;
    const confirmPassword =
      this.passwordFormCmpt?.userForm?.value?.confirmPassword;
    // this.passwordResetLoader = true;
    if (password && confirmPassword) {
      this.loginSub = this.loginService
        .addNewPassword(
          password,
          confirmPassword,
          this.activatedRoute.snapshot.queryParams?.t,
        )
        .subscribe({
          next: (res: PasswordResponse) => {
            if (res?.success) {
              this.router.navigate(['/login']);
              this.matSnackBar.open(
                this.translate.instant('FORGOT_PASSWORD.RESET_SUCCESS'),
                'OK',
                {
                  duration: 5000,
                },
              );
            } else {
              if (this.errorMessage.INVALIDPASSWORD === res?.message) {
                this.f.password.setErrors({ invalidPassword: true });
              } else if (this.errorMessage.OTPNOTVERIFIED === res?.message) {
                this.router.navigate(['forgot-password/verify'], {
                  queryParams: {
                    t: this.activatedRoute.snapshot.queryParams?.t,
                  },
                  queryParamsHandling: 'merge',
                });
                this.snackBarClose(
                  this.translate.instant('FORGOT_PASSWORD.ENTER_OTP'),
                  5000,
                );
              } else if (this.errorMessage.PASSWORD_EXISTS === res?.message) {
                this.snackBarClose(
                  this.translate.instant('FORGOT_PASSWORD.ENTER_OTP'),
                  5000,
                );
              } else if (this.errorMessage.RE_USE_PASSWORD === res?.message) {
                this.snackBarClose(
                  this.translate.instant('FORGOT_PASSWORD.RE_USE_PASSWORD'),
                  5000,
                );
              } else if (this.errorMessage.UNAUTHORIZED === res?.message) {
                this.snackBarClose(
                  this.translate.instant('FORGOT_PASSWORD.SECTION_EXPIRED'),
                  5000,
                );
              } else {
                this.snackBarClose(
                  this.translate.instant('GLOBAL.ERROR'),
                  5000,
                );
              }
            }
          },
          error(err) {
            console.log(err);
          },
        });
    }
  }

  private snackBarClose(message: string, duration: number) {
    this.matSnackBar.open(message, 'OK', {
      duration: duration,
    });
  }

  public openSnackBar(msg: string, duration: number = 5000) {
    if (msg)
      this.snackBar.open(msg, this.translate.instant('GLOBAL.OK'), {
        duration: duration,
      });
  }

  public ngOnDestroy() {
    if (this.loginSub) {
      this.loginSub.unsubscribe();
    }
  }
}
