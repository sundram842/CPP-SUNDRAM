export enum AppointmentContext {
  APPOINTMENTS = 'appointments',
  APPOINTMENTS_VIEW_ALL = 'appointment view all',
  MEMBERS_APPOINTMENT_LIST = 'members appointment list',
}

export enum InvoiceContext {
  INVOICES = 'invoices',
  INVOICES_LIST = 'invoices list',
}

export enum EnrollmentStatus {
  PAID = 'Successful',
  INITIATED = 'initiated',
  FAILED = 'failed',
}

export enum InvoiceError {
  INVALID_ID = 'error_order_id_invalid',
}

export enum Items {
  REGISTRATION = 'registration',
}

export enum EnrollmentContext {
  ENROLLMENTS = 'invoices',
  ENROLLMENTS_LIST = 'invoices list',
}

export enum MemberContext {
  MEMBERS = 'members',
  MEMBERS_LIST = 'member list',
}
export enum Title {
  APPOINTMENTS = 'Appointments',
  INVOICES = 'Orders',
  UPCOMING_CLASSES = 'Upcoming batches',
}

export enum Genders {
  MALE = 'Male',
  MALE_VALUE = 'male',
  FEMALE = 'Female',
  FEMALE_VALUE = 'female',
  NON_BINARY = 'Non-binary',
  NON_BINARY_VALUE = 'non-binary',
  TRANSGENDER = 'Transgender',
  TRANSGENDER_VALUE = 'transgender',
  NOT_TO_DISCLOSE = 'Not to disclose',
  NOT_TO_DISCLOSE_VALUE = 'not to disclose',
}

export enum Invoice {
  SUCCEDDED = 'succedded',
  FAILED = 'failed',
}

export enum AppointmentSource {
  TRIAL = 'trial',
  PAID = 'paid',
}

export enum AppointmentData {
  CANCELLED = 'cancelled',
}

export enum AppointmentDetailErrorMessage {
  INVALID_CLASS_ID = 'error_class_id_not_valid',
  INVALID_IMPERSONATION_ID = 'error_invalid_impersonation_id',
  CLASS_NOT_FOUND = 'error_class_not_found_with_user',
}

export enum AppointmentErrorMessage {
  INVALID_USER_GROUP = 'error_imperson_must_be_user_group',
  INVALID_IMPERSONATION_ID = 'error_invalid_impersonation_id',
  USER_GROUP_NOT_FOUND = 'error_user_group_not_found',
  STUDENT_BATCH_NOT_FOUND = 'error_student_batch_not_found',
}

export enum EnrollmentQuestionAndAnswers {
  ANY_ALLERGIES = 'Any allergies',
  MEDICAL_HISTORY = 'Medical history',
  GUARDIAN1 = 'Guardian 1',
  GUARDIAN2 = 'Guardian 2',
  EMERGENCY_CONTACT = 'Emergency Contact',
  MEDICAL_DETAILS = 'medical_details',
  FILL_IN_DETAILS = 'Please fill in the details',
  ALLERGIES_COMMENT = 'allergies-comment',
  MEDICAL_HISTORY_COMMENT = 'medical-history-comment',
  GUARDIAN_DROPDOWN = 'guardian_dropdown',
  REFERRAL_PANEL = 'referralPanel',
  GUARDIAN_1 = 'guardian1',
  GUARDIAN_2 = 'guardian2',
  EMERGENCY_CONTACT_NAME = 'emergencyContact',
  REGISTRATION = 'registration',
  RELATION1 = 'relation1',
  RELATION2 = 'relation2',
}
