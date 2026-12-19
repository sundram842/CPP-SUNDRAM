import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../data-providers/cart.service';
import { map, take } from 'rxjs/operators';
import { Cart, CartPreviewReqBody } from '../../models/cart';
import { ItemType, UserData } from '../../models/cart-item';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ClearCartPopupComponent } from 'src/app/global/components/clear-cart-popup/clear-cart-popup.component';
import { Observable } from 'rxjs';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { Plan } from 'src/app/batch/models/plan';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import { MemberService } from 'src/app/global/services/members/member.service';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent implements OnInit, OnDestroy {
  public cartLoading: boolean = false;

  public showError: boolean = false;

  public errorMessage?: string;

  public cart?: Cart;

  public itemType: typeof ItemType = ItemType;

  private batchId!: number;

  private customer!: string;

  private plan!: Plan;

  public id?: string;

  public userData!: UserData;

  public creditPoints?: number;

  public paymentButtonStatus: boolean = true;

  public termsAndConditionsUrl!: string;

  constructor(
    private router: Router,
    private cartService: CartService,
    private dialog: MatDialog,
    private localStorage: SessionService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
    private commonService: CommonService,
    private memberService: MemberService,
  ) {}

  public ngOnInit(): void {
    if (environment?.termsAndConditionsUrl) {
      this.termsAndConditionsUrl = environment?.termsAndConditionsUrl;
    }
    this.setPageTitle();
    const batchId = this.localStorage.getBatchId();
    const customer = this.localStorage.getCustomer();
    this.localStorage.setClearCartData(String(true));
    const plan = localStorage.getItem('plan');
    if (document.body) document.body.style.backgroundColor = 'var(--color22)';

    if (batchId && customer && plan) {
      this.batchId = Number(batchId);
      this.customer = customer;
      this.plan = JSON.parse(plan) as Plan;
      this.userData = {
        batchId: this.batchId,
        customer: this.customer,
        plan: this.plan,
      };
      this.getCartPreviewData();
    } else {
      this.router.navigateByUrl('locations');
    }
  }

  public setPageTitle(): void {
    const title = this.translate.instant('CHECKOUT.CHECKOUT');
    this.commonService.updateHeader({ title: title });
  }

  private getCartPreviewData(): void {
    this.cartLoading = true;
    const data: CartPreviewReqBody = new CartPreviewReqBody().bindInput(
      this.batchId,
      this.customer,
      this.plan,
    );
    this.cartService
      .getCartPreviewData(data)
      .pipe(take(1))
      .subscribe((response) => {
        if (response.success) {
          this.showError = false;
          this.cart = response.cart;
        } else {
          this.showError = true;
          this.errorMessage = response.message;
        }
        this.cartLoading = false;
      });
  }

  public proceedToCheckout(): void {
    if (this.creditPoints) {
      this.cartService.sendData(this.creditPoints);
    }
    this.router.navigateByUrl('/payment');
    this.localStorage.setClearCartData(String(false));
  }

  public receiveCreditPoints(event: number) {
    this.creditPoints = event;
  }

  public canDeactivate(): boolean | Observable<boolean> | Promise<boolean> {
    const plan = localStorage.getItem('plan');
    if (
      plan &&
      this.localStorage.getCustomer() &&
      this.localStorage.getClearCartData() === 'true'
    ) {
      const dialogRef: MatDialogRef<ClearCartPopupComponent> = this.dialog.open(
        ClearCartPopupComponent,
        {
          width: '450px',
          panelClass: ['custommodal', 'clearCartPopup'],
          disableClose: true,
        },
      );

      return dialogRef.afterClosed().pipe(
        map((choice) => {
          if (choice) {
            this.localStorage.setClearCartData(String(choice));
          }
          return choice;
        }),
      );
      // return false;
    } else {
      return true;
    }
  }

  public openSnackBar(message: string): void {
    this.snackBar.open(message, 'X', { duration: 500 });
  }

  public getImpersonationId(id: string) {
    this.id = id;
  }

  public ngOnDestroy(): void {
    if (document.body) document.body.style.backgroundColor = '';
  }

  public checkBoxStatus(event: MatCheckboxChange) {
    this.paymentButtonStatus = event.checked ? false : true;
  }
}
