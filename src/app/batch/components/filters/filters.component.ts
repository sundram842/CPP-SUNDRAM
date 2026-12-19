import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { AgeGroup } from '../../models/eligibility-criteria';
import {
  AgeGroupResponse,
  BatchService,
} from '../../data-providers/batch.service';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import {
  LocationResponse,
  LocationService,
} from 'src/app/location/data-providers/location.service';
import { Location } from 'src/app/location/models/location';
import {
  BatchFilterFromControls,
  BatchFilterParams,
  FilterForm,
  batchFilterQueryParams,
} from '../../models/batch-constants';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
  ScreenSize,
  ScreenSizeService,
} from 'src/app/global/services/screen-size/screen-size.service';
import { BreakpointObserver } from '@angular/cdk/layout';
const tabMediaQuery = '(max-width: 1024px)';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { SharedService } from 'src/app/shared/services/shared.service';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.scss'],
})
export class FiltersComponent {
  public locations?: Location[];

  public filterForm!: UntypedFormGroup;

  public locationError?: boolean;

  public ageGroupError?: boolean;

  public ageGroupsLoading: boolean = false;

  public locationsLoading: boolean = false;

  public ageGroups?: AgeGroup[];

  private paramslug?: string;

  public size?: string;

  public screenSize: typeof ScreenSize = ScreenSize;

  public isSmallScreen = false;

  private responsiveFiltersDialogRef?: MatDialogRef<any>;

  @Output() filterValueEmitter = new EventEmitter();

  @Input({ required: true }) classesCount!: number;

  @ViewChild('responsiveFilters', { static: true }) responsiveFilters!: any;

  constructor(
    private readonly lookupService: SharedService,
    private readonly batchService: BatchService,
    private readonly locationService: LocationService,
    private router: Router,
    private readonly datePipe: DatePipe,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private screenSizeService: ScreenSizeService,
    private breakpointObserver: BreakpointObserver,
    private sessionService: SessionService,
  ) {
    this.screenSizeService.handleObservable().subscribe((x) => {
      this.size = ScreenSize[x];
    });
  }

  public ngOnInit(): void {
    this.route.params.subscribe((response) => {
      if (response && response.location) {
        this.paramslug = response.location;
        this.prepareForm();
        this.getAgeGroups();
        this.locationList();
        this.setQueryParams();
      }
    });
    this.breakpointObserver.observe([tabMediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
  }

  private setQueryParams(): void {
    this.route.queryParams.subscribe((response) => {
      if (response) {
        batchFilterQueryParams.map((param) => {
          if (response[param]) {
            this.filterForm
              .get(BatchFilterFromControls[param])
              ?.setValue(response[param]);
          }
        });
        const filtercontrols = new FilterForm().bindData(
          this.filterForm.value.dateFrom,
          this.filterForm.value.dateTo,
          this.filterForm,
        );
        this.filterValueEmitter.emit(filtercontrols);
      }
    });
  }

  private getAgeGroups(): void {
    this.lookupService
      .getAgeGroups()
      .subscribe((response: AgeGroupResponse) => {
        if (response.success && response.data) {
          this.ageGroupError = false;
          this.ageGroups = response.data;
        } else {
          this.ageGroupError = true;
        }
        this.ageGroupsLoading = false;
      });
  }

  private locationList(): void {
    this.locationService.getLocationList().subscribe({
      next: (response: LocationResponse) => {
        if (response?.success) {
          this.locationError = false;
          this.locations = response?.location;
          if (!this.locations || !this.locations.length) {
            this.router.navigateByUrl('/locations');
          } else {
            this.getDefaultLocation();
          }
        } else {
          this.locationError = true;
          this.router.navigateByUrl('/locations');
        }
        this.locationsLoading = false;
      },
    });
  }

  private getDefaultLocation() {
    const storedSlug = localStorage.getItem('slug');
    if (storedSlug && this.paramslug) {
      const getLocation = this.locations?.find(
        (data) => data?.slug === this.paramslug,
      );
      if (getLocation) this.filterForm?.get('location')?.setValue(getLocation);
      else {
        this.router.navigateByUrl('/locations');
      }
    } else if (this.paramslug && !storedSlug) {
      const getLocation = this.locations?.find(
        (data) => data?.slug === this.paramslug,
      );
      if (getLocation) {
        this.filterForm?.get('location')?.setValue(getLocation);
        this.sessionService.setLocationId(String(getLocation?.id));
        this.sessionService.setSlug(getLocation.slug ?? '');
      } else {
        this.router.navigateByUrl('/locations');
      }
    } else {
      this.router.navigateByUrl('/locations');
    }
  }

  private prepareForm(): void {
    this.filterForm = new UntypedFormGroup({
      dateFrom: new UntypedFormControl(),
      dateTo: new UntypedFormControl(),
      location: new UntypedFormControl(),
      ageGroup: new UntypedFormControl(),
    });
  }

  public applyFilters(): void {
    const dateFrom: string =
      this.datePipe.transform(
        this.filterForm?.get('dateFrom')?.value,
        'yyyy-MM-dd',
      ) ?? '';
    const dateTo: string =
      this.datePipe.transform(
        this.filterForm?.get('dateTo')?.value,
        'yyyy-MM-dd',
      ) ?? '';

    const queryParams = new BatchFilterParams().bindData(
      dateFrom,
      dateTo,
      this.filterForm,
    );

    const filtercontrols = new FilterForm().bindData(
      dateFrom,
      dateTo,
      this.filterForm,
    );

    let route: string[] = [];
    if (filtercontrols.location) {
      const location = this.filterForm.get('location')?.value;
      this.sessionService.setLocationId(String(location?.id));
      this.sessionService.setSlug(location.slug ?? '');
      route = [`/classes/${location?.slug}`];
    }
    this.router.navigate(route, {
      queryParamsHandling: 'merge',
      relativeTo: this.route,
      queryParams,
      replaceUrl: true,
    });

    this.filterValueEmitter.emit(filtercontrols);
    this.responsiveFiltersDialogRef?.close();
  }

  public clearFilters(): void {
    const params = this.route.snapshot.queryParams.view;
    this.filterForm.reset();
    this.getDefaultLocation();
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { view: params },
    });
    this.filterValueEmitter.emit({});
  }

  openResponsiveFilters(): void {
    this.responsiveFiltersDialogRef = this.dialog.open(this.responsiveFilters, {
      width: '400px',
      panelClass: ['custommodal', 'responsiveFiltersPopup'],
    });
  }
}
