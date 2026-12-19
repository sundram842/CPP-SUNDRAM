export enum ErrorMessage {
  INVALID_EMAIL = 'error_invalid_email',
  INVALID_OTP = 'error_verification_code_failed',
  INVALID_PASSWORD = 'error_password_does_not_match',
  INVALID_Email_FORMAT = 'error_invalid_email_format',
  INVALID_INPUT_FORMAT = 'error_invalid_input_data_format',
  INVALID_CLIENT_ID = 'error_invalid_client_id',
  INVALID_USER_ID = 'error_invalid_user_id',
  ERROR_EMAIL_ALREADY_USED_AS_MEMBER = 'error_email_already_used_as_member',
}

export enum RegisterSource {
  EMAIL = 'email',
  FACEBOOK = 'gmail',
  APPLE = 'apple',
}
export enum RouterName {
  EMAIL = 'Email-Validation-Step',
  OTP = 'OTP-Confirmation-Step',
  PASSWORD = 'Password-Reset-Step',
}
