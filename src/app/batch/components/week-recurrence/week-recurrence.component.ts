import { Component, Input } from '@angular/core';
import { CustomWeek, DayOfWeek, days } from '../../models/batch-constants';
import { Batch } from '../../models/batch';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-week-recurrence',
  templateUrl: './week-recurrence.component.html',
  styleUrls: ['./week-recurrence.component.scss'],
})
export class WeekRecurrenceComponent {
  public customWeek: typeof CustomWeek = CustomWeek;

  public daysOfWeek: string[] = days;

  @Input({ required: true }) specialDays?: Batch;

  constructor(private readonly translate: TranslateService) {}

  public getColorForDay(day: string): string | null {
    const repeatOn = this.specialDays?.recurringPattern?.repeatOn;
    if (repeatOn) {
      const specialDaysNames: string[] = repeatOn?.map(
        (specialDay: number) => DayOfWeek[specialDay],
      );
      if (specialDaysNames.includes(day)) {
        return CustomWeek.SELECTED;
      } else {
        return CustomWeek.DEFAULT;
      }
    }
    return null;
  }

  public getDay(): string | null {
    if (
      this.specialDays?.recurringPattern?.repeatEvery === 1 &&
      this.specialDays?.recurringPattern?.frequency == 1
    ) {
      return this.translate.instant('BATCH.DAY');
    } else if (
      this.specialDays?.recurringPattern?.repeatEvery !== 1 &&
      this.specialDays?.recurringPattern?.frequency == 1
    ) {
      return this.translate.instant('BATCH.DAYS');
    } else if (
      this.specialDays?.recurringPattern?.repeatEvery === 1 &&
      this.specialDays?.recurringPattern?.frequency == 2
    ) {
      return this.translate.instant('BATCH.WEEK');
    } else if (
      this.specialDays?.recurringPattern?.repeatEvery !== 1 &&
      this.specialDays?.recurringPattern?.frequency == 2
    ) {
      return this.translate.instant('BATCH.WEEKS');
    }
    return null;
  }
}
