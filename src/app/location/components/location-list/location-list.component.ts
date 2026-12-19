import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import {
  LocationResponse,
  LocationService,
} from '../../data-providers/location.service';
import { Location } from '../../models/location';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import { TranslateService } from '@ngx-translate/core';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { BreakpointObserver } from '@angular/cdk/layout';
const mediaQuery = '(max-width: 540px)';
@Component({
  selector: 'app-location-list',
  templateUrl: './location-list.component.html',
  styleUrls: ['./location-list.component.scss'],
})
export class LocationListComponent {
  private locationListSub!: Subscription;

  public selectedLocation?: Location;

  public locations?: Location[];

  showError?: boolean;

  errorMessage?: string;

  locationsLoading?: boolean;

  public isSmallScreen: boolean = false;

  constructor(
    private readonly locationService: LocationService,
    private router: Router,
    private readonly commonService: CommonService,
    private readonly translate: TranslateService,
    private sessionService: SessionService,
    private breakpointObserver: BreakpointObserver,
  ) {
    this.setPageTitle();
  }

  public ngOnInit(): void {
    this.getLocations();
    this.breakpointObserver.observe([mediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
  }

  public setPageTitle(): void {
    const title = this.translate.instant('GLOBAL.LOCATION_HEADER');
    this.commonService.updateHeader({ title: title });
  }

  private getLocations(): void {
    this.locationsLoading = true;
    this.locationListSub = this.locationService.getLocationList().subscribe({
      next: (res: LocationResponse) => {
        if (res?.success) {
          this.showError = false;
          this.locations = res?.location;
          const locationId = this.sessionService.getLocationId();
          if (locationId) {
            this.onLocationChange(parseInt(locationId));
          }
        } else {
          this.showError = true;
          this.errorMessage = res.message;
        }
        this.locationsLoading = false;
      },
      error(err) {
        console.log(err);
      },
    });
  }

  onLocationChange(locationId?: number): void {
    this.selectedLocation = this.locations?.find(
      (location) => location.id === locationId,
    );
    this.selectedLocation?.setIsSelected(true);
  }

  public isSelected(location: Location): boolean {
    return this.locations?.includes(location) ?? false;
  }

  public proceed() {
    this.sessionService.setLocationId(String(this.selectedLocation?.id));
    this.sessionService.setSlug(this.selectedLocation?.slug ?? '');
    this.router.navigate([`/classes/${this.selectedLocation?.slug}`]);
  }

  public ngOnDestroy() {
    if (this.locationListSub) {
      this.locationListSub.unsubscribe();
    }
  }
}
