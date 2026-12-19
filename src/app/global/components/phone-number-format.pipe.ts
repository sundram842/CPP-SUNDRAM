import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phoneNumberFormat',
})
export class PhoneNumberFormatPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return value;
    const numericValue = value.replace(/\D/g, '');
    const countryCodeRemoved = numericValue.replace(/^1/, '');
    const formattedValue = countryCodeRemoved.replace(
      /(\d{3})(\d{3})(\d{4})/,
      '($1)-$2-$3',
    );
    return formattedValue;
  }
}
