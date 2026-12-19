export enum ErrorMessage {
  INVALIDEMAIL = 'error_email_invalid',
  INVALIDOTP = 'error_otp_is_invalid',
  INVALIDPASSWORD = 'error_old_password_does_not_match',
  OTPNOTVERIFIED = 'error_otp_not_verified',
  PASSWORD_EXISTS = 'error_new_password_cannot_be_same_as_old_password',
  OTP_EXPIRED = 'error_resend_password_token_expired',
  JWT_EXPIRED = 'jwt expired',
  RE_USE_PASSWORD = 'error_new_password_must_not_be_same_as_old',
  UNAUTHORIZED = 'Unauthorized',
}

export enum RouterName {
  EMAIL = 'forgot-password',
  OTP = 'verify',
  PASSWORD = 'set-password',
}
