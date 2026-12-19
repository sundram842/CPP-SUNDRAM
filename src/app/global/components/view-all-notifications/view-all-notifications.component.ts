import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NotificationListComponent } from '../notification-list/notification-list.component';
import { CommonService } from '../../shared/data-providers/common.service';

@Component({
  selector: 'app-view-all-notifications',
  standalone: true,
  imports: [CommonModule, TranslateModule, NotificationListComponent],
  templateUrl: './view-all-notifications.component.html',
  styleUrls: ['./view-all-notifications.component.scss'],
})
export class ViewAllNotificationsComponent {
  constructor(
    private readonly translate: TranslateService,
    private readonly commonService: CommonService,
  ) {
    this.setPageTitle();
  }

  private setPageTitle(): void {
    const title = this.translate.instant('HEADER.NOTIFICATIONS');
    this.commonService.updateHeader({ title: title });
  }
}
