import { FormControl, ValidationErrors } from '@angular/forms';
import { FunctionFactory } from 'survey-core';
function isTrimmed(params: any[]) {
  const value = params[0];
  const minLength = params[1];
  return value?.trim().length >= minLength;
}
FunctionFactory.Instance.register('isTrimmed', isTrimmed);

export function noWhitespaceValidator(
  control: FormControl,
): ValidationErrors | null {
  const isWhitespace = String(control.value || '').indexOf(' ') !== -1;
  const isValid = !isWhitespace;

  if (control.value === '') {
    return null; // No error for an empty value
  }

  return isValid ? null : { whitespace: true }; // Return 'whitespace' error if the value contains whitespace
}

export function onlyWhitespaceValidator(
  control: FormControl,
): ValidationErrors | null {
  const isValid = control.value ? control.value.trim().length > 0 : true;

  return isValid ? null : { whitespace: true }; // Return 'whitespace' error if the value contains whitespace
}
