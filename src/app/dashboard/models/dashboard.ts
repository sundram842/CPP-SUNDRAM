import { Injectable } from '@angular/core';
import { Adapter } from 'src/app/global/utils/adapter';

export class Dashboard {
  firstName?: string;

  middleName?: string;

  lastName?: string;

  displayName?: string;

  relation?: string;

  memberType?: string;

  age?: number;
}

@Injectable({
  providedIn: 'root',
})
export class AppointmentAdapter implements Adapter<Dashboard> {
  adapt() {
    const dashboard = new Dashboard();
    try {
    } catch (e) {
      console.log(e);
      throw e;
    }
    return dashboard;
  }
}
