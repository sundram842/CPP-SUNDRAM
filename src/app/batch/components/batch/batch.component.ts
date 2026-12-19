import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BatchFilterParams,
  FilterForm,
  SelectedView,
} from '../../models/batch-constants';
import { DatePipe } from '@angular/common';
import {
  BatchListResponse,
  BatchService,
} from '../../data-providers/batch.service';
import { Batch } from '../../models/batch';
import {
  ScreenSize,
  ScreenSizeService,
} from 'src/app/global/services/screen-size/screen-size.service';
import { environment } from 'src/environments/environment';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import { TranslateService } from '@ngx-translate/core';
import { SessionService } from 'src/app/global/services/session-service/session.service';

@Component({
  selector: 'app-batch',
  templateUrl: './batch.component.html',
  styleUrls: ['./batch.component.scss'],
})
export class BatchComponent implements OnInit {
  public view: typeof SelectedView = SelectedView;

  public selectedView: string = SelectedView.LIST;

  public classesCount: number = 0;

  public receivedFormValue?: FilterForm;

  public showError?: boolean;

  public errorMessage?: string;

  public batchesLoading?: boolean;

  public batchList?: Batch[];

  private locationId?: string;

  public size?: string;

  public screenSize: typeof ScreenSize = ScreenSize;

  public docElement!: HTMLElement;

  public noRecordsFound = environment.noRecordsFound;

  constructor(
    private readonly router: Router,
    private readonly datePipe: DatePipe,
    private batchService: BatchService,
    private route: ActivatedRoute,
    private screenSizeService: ScreenSizeService,
    private readonly commonService: CommonService,
    private readonly translate: TranslateService,
    private sessionService: SessionService,
  ) {
    this.setPageTitle();
  }

  ngOnInit(): void {
    this.screenSizeService.handleObservable().subscribe((x) => {
      this.size = ScreenSize[x];
    });
    this.locationId = this.sessionService.getLocationId() ?? '';

    if (this.locationId) {
      this.getBatchesList(this.locationId);
    } else {
      this.router.navigateByUrl('/locations');
      return;
    }

    this.getScreenSize();
  }

  public setPageTitle(): void {
    const title = this.translate.instant('GLOBAL.CLASSES_HEADER');
    this.commonService.updateHeader({ title: title });
  }

  getScreenSize(): void {
    this.screenSizeService.handleObservable().subscribe((response: any) => {
      const size: ScreenSize = response;
      this.setView(size);
    });
  }

  setView(size: ScreenSize): void {
    this.route.queryParams.subscribe((response) => {
      if (response && response.view) {
        if (size === ScreenSize.mobile && response.view !== SelectedView.GRID) {
          this.router.navigate([], {
            queryParams: { view: SelectedView.GRID },
            replaceUrl: true,
          });
          this.selectedView = SelectedView.GRID;
        } else {
          this.router.navigate([], { queryParams: response, replaceUrl: true });
          this.selectedView = response.view;
        }
      } else {
        if (size === ScreenSize.mobile) {
          this.router.navigate([], {
            queryParams: { view: SelectedView.GRID },
            replaceUrl: true,
          });
          this.selectedView = SelectedView.GRID;
        } else {
          this.router.navigate([], {
            queryParams: { view: SelectedView.LIST },
            replaceUrl: true,
          });
          this.selectedView = SelectedView.LIST;
        }
      }
    });
  }

  private getBatchesList(id?: string, filters?: BatchFilterParams): void {
    this.batchesLoading = true;
    this.batchService
      .getBatchList(id, filters)
      .subscribe((res: BatchListResponse) => {
        if (res.success && res.responseData) {
          this.showError = false;
          this.batchList = res.responseData;
          this.classesCount = res.responseData.length;
        } else {
          this.showError = true;
          this.errorMessage = res.message;
          this.batchList = [];
          this.classesCount = 0;
        }
        this.batchesLoading = false;
      });
  }

  public onToggleChange(selectedView: string): void {
    this.selectedView = selectedView;
    this.router.navigate([], {
      queryParams: { view: selectedView },
      replaceUrl: true,
      queryParamsHandling: 'merge',
    });
  }

  public filtersValue(formValue: FilterForm): void {
    if (formValue?.location) {
      this.locationId = String(formValue.location);
      delete formValue.location;
    }

    this.getBatchesList(this.locationId, formValue);
  }
}
