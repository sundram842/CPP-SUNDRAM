import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { User } from 'src/app/user/models/eligible-user';
import { MemberBasicInfo } from '../../models/global-constants';
import { SharedModule } from 'src/app/shared/shared.module';
import { environment } from 'src/environments/environment';
import { EnrollAdressComponent } from 'src/app/user/components/enroll-address/enroll-address.component';
import { MatDialog } from '@angular/material/dialog';
import {
  AddressResponse,
  AddressService,
} from '../../services/address/address.service';
import { Address } from '../../models/address';

@Component({
  selector: 'app-basic-details',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './basic-details.component.html',
  styleUrls: ['./basic-details.component.scss'],
})
export class BasicDetailsComponent {
  public memberDetailLoading: boolean = false;

  private getMemberDetailSub!: Subscription;

  private getMemberDetailForProfileSub!: Subscription;

  public showError: boolean = false;

  public memberProfileContext = MemberBasicInfo;

  public errorMessage?: string;

  public email?: string;

  public mobile?: string;

  public memberDetail?: User;

  // public emailHide?: boolean = true;

  public mobileHide?: boolean = true;

  public profileImage = environment.sampleProfileImage;

  public fullAddress!: string;

  public addressDetails?: Address;

  @Input({ required: true }) memberDetails!: User;

  public memberBasicDetails!: User;

  @Input({ required: true }) detailContext!: MemberBasicInfo;

  @Output() sucess = new EventEmitter<boolean>();

  constructor(
    private dialog: MatDialog,
    private readonly addressService: AddressService,
  ) {}

  public ngOnInit() {
    this.email = this.memberDetails.email;
    this.mobile = this.memberDetails.maskedContactNumber;
    this.memberBasicDetails = this.memberDetails;
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (
      changes.memberDetails.previousValue !== changes.memberDetails.currentValue
    ) {
      this.getAddress();
    }
    if (
      changes.memberDetails.previousValue !== changes.memberDetails.currentValue
    ) {
      this.memberBasicDetails = this.memberDetails;
    }
  }

  // public displayEmail() {
  //   this.emailHide = !this.emailHide;
  //   if (this.email === this.memberDetails.maskedEmail) {
  //     this.email = this.memberDetails.email;
  //   } else if (this.email === this.memberDetails.email) {
  //     this.email = this.memberDetails.maskedEmail;
  //   }
  // }

  public displayMobile() {
    this.mobileHide = !this.mobileHide;
    if (this.mobile === this.memberDetails.maskedContactNumber) {
      this.mobile = this.memberDetails.contactNumber;
    } else if (this.mobile === this.memberDetails.contactNumber) {
      this.mobile = this.memberDetails.maskedContactNumber;
    }
  }

  public getAddress() {
    const addressId = this.memberDetails?.addressId;
    if (addressId) {
      this.addressService
        .getAddress(addressId)
        .subscribe((response: AddressResponse) => {
          if (response.success && response.data) {
            this.addressDetails = response.data;
            this.fullAddress = this.constructorAddress(response.data);
          }
        });
    }
  }

  public constructorAddress(data: Address): string {
    const address = [];

    if (data.streetName) address.push(data.streetName);
    if (data.streetNumber) address.push(data.streetNumber);
    if (data.landmark) address.push(data.landmark);
    if (data.suite) address.push(data.suite);
    if (data.city) address.push(data.city);
    if (data.state) address.push(data.state);
    if (data.postalCode) address.push(data.postalCode);
    if (data.country) address.push(data.country);

    const addressString = address.join(', ');

    return addressString;
  }

  public ngOnDestroy() {
    if (this.getMemberDetailSub) {
      this.getMemberDetailSub.unsubscribe();
    }
    if (this.getMemberDetailForProfileSub) {
      this.getMemberDetailForProfileSub.unsubscribe();
    }
  }

  public editOnboardingDetails(id: string) {
    this.dialog
      .open(EnrollAdressComponent, {
        width: '700px',
        panelClass: ['custommodal', 'customSurveyAddressPopup'],
        data: {
          memberId: id,
          addressDetails: this.addressDetails,
          status: true,
        },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((data: boolean) => {
        this.sucess.emit(data);
      });
  }
}
