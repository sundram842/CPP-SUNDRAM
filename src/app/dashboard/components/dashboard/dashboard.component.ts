import { AfterViewInit, Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, AfterViewInit {
  constructor(
    private translate: TranslateService,
    private commonService: CommonService,
  ) {}

  ngOnInit(): void {
    return;
  }

  ngAfterViewInit(): void {
    this.setPageTitle();
  }

  public setPageTitle(): void {
    const title = this.translate.instant('HEADER.DASHBOARD');
    this.commonService.updateHeader({ title: title });
  }
}
