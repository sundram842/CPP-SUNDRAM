import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  Renderer2,
} from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import {
  CartService,
  VerifyOrderResponse,
} from 'src/app/cart/data-providers/cart.service';
import {
  Cart,
  CartPreviewReqBody,
  CreateOrderReqBody,
  InitiatePaymentReqBody,
} from 'src/app/cart/models/cart';
import { ConfirmationPopupComponent } from '../confirmation-popup/confirmation-popup.component';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { SharedModule } from 'src/app/shared/shared.module';
import { Subscription, filter, take } from 'rxjs';
import { SessionService } from '../../services/session-service/session.service';
import { Plan } from 'src/app/batch/models/plan';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartItem } from 'src/app/cart/models/cart-item';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RewardPoints } from 'src/app/cart/models/order';
import { environment } from 'src/environments/environment';
import { createMockStripe } from 'src/mock-api/mock-stripe';

declare var Stripe: any; // : stripe.StripeStatic;
export interface OrderData {
  errMsg: string;
  orderId: string;
}

@Component({
  selector: 'app-secure-payment',
  templateUrl: './secure-payment.component.html',
  styleUrls: ['./secure-payment.component.scss'],
  standalone: true,
  imports: [
    TranslateModule,
    SharedModule,
    CurrencyPipe,
    CommonModule,
    ConfirmationPopupComponent,
  ],
})
export class SecurePaymentComponent implements OnInit {
  @ViewChild('cardElement', { static: true }) cardElement?: ElementRef;

  private stripe: any; // : stripe.Stripe;

  private card: any;

  public cardErrors: any;

  public cart?: Cart;

  private getCartPreviewDataWithCreditPointsSub!: Subscription;

  private getCartPreviewDataSub!: Subscription;

  public loading = false;

  private elements: any;

  public paymentInProgress?: boolean;

  private usedCreditPoints?: number | null;

  private batchId!: number;

  private customer!: string;

  public showError: boolean = false;

  public errorMessage?: string;

  private plan!: Plan;

  private cartItems!: CartItem[];

  private isPaymentDone: boolean = false;

  public hasError: boolean = false;

  private paymentTrackId!: string;

  private orderId?: string;

  private enrollmentAnswers!: any;

  private paymentRef!: number;

  public usableCreditPoints?: number | null;

  private usedCredits?: number | null;

  constructor(
    private renderer: Renderer2,
    private cartService: CartService,
    private sessionService: SessionService,
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    private localStorage: SessionService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
  ) {}

  public ngOnInit() {
    this.removeCreditPointsOnNavigation();
    this.handleStorageChanges();
    this.usableCreditPoints = this.cartService.getData();
    if (!this.usableCreditPoints) {
      this.usedCredits = this.sessionService.getUsedRewardPoints();
    }
    const batchId = this.localStorage.getBatchId();
    const customer = this.localStorage.getCustomer();
    this.localStorage.setClearCartData(String(true));
    const plan = localStorage.getItem('plan');
    const paymentTrackId = this.localStorage.getPaymentTrackId();
    const enrollmentAnswer = this.sessionService.getEnrollData();
    const paymentRef = this.localStorage.getPaymentRef();
    this.loading = true;
    if (batchId && customer && plan) {
      this.batchId = Number(batchId);
      this.customer = customer;
      this.plan = JSON.parse(plan) as Plan;
      if (paymentTrackId && paymentRef && enrollmentAnswer) {
        this.paymentTrackId = paymentTrackId;
        this.paymentRef = Number(paymentRef);
        this.enrollmentAnswers = JSON.parse(enrollmentAnswer);
      }
      this.route.queryParams.subscribe((response) => {
        if (response && response.payment_intent) {
          this.isPaymentDone = true;
          if (this.usedCredits) {
            this.getCartPreviewDataWithCreditPoints(this.usedCredits);
          } else {
            this.getCartPreviewData();
          }
        } else {
          this.isPaymentDone = false;
          if (this.usableCreditPoints) {
            this.getCartPreviewDataWithCreditPoints(this.usableCreditPoints);
          } else {
            this.getCartPreviewData();
          }
        }
      });
    } else {
      this.router.navigateByUrl('locations');
    }
  }

  private removeCreditPointsOnNavigation() {
    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd => event instanceof NavigationEnd,
        ),
      )
      .subscribe((event: NavigationEnd) => {
        if (event.url !== '/payment') {
          this.sessionService.removeUsedRewardPoints();
        }
      });
  }

  private handleStorageChanges() {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === RewardPoints.USED_REWARDS_POINTS) {
        this.sessionService.removeUsedRewardPoints();
      }
    };

    window.addEventListener('storage', handleStorageChange);
  }

  private getCartPreviewDataWithCreditPoints(creditPoints: number): void {
    const data: CartPreviewReqBody = new CartPreviewReqBody().bindUserData(
      this.batchId,
      this.customer,
      creditPoints,
      this.plan,
    );
    this.getCartPreviewDataWithCreditPointsSub = this.cartService
      .getCartPreviewData(data)
      .pipe(take(1))
      .subscribe((response) => {
        if (response.success) {
          this.cart = response.cart;
          if (
            this.cart?.priceBreakUp?.rewardCredits !== 0 &&
            this.cart?.usableCreditPoints
          ) {
            this.usedCreditPoints = this.cart?.usableCreditPoints;

            if (this.usableCreditPoints) {
              this.sessionService.setUsedRewardPoints(this.usedCreditPoints);
            }
          }
          this.cartItems = this.cart?.items ?? [];
          if (this.isPaymentDone) {
            this.createOrderWithUsedCreditPoints(creditPoints);

            //this.createOrder();
          } else {
            this.initiatePayment();
          }
        }
      });
    this.cartService.clearData();
  }

  private getCartPreviewData(): void {
    const data: CartPreviewReqBody = new CartPreviewReqBody().bindInput(
      this.batchId,
      this.customer,
      this.plan,
    );
    this.getCartPreviewDataSub = this.cartService
      .getCartPreviewData(data)
      .pipe(take(1))
      .subscribe((response) => {
        if (response.success) {
          this.cart = response.cart;
          this.cartItems = this.cart?.items ?? [];
          if (this.isPaymentDone) {
            this.createOrder();
          } else {
            this.initiatePayment();
          }
        }
      });
  }

  private initiatePayment(): void {
    const data: InitiatePaymentReqBody = {
      amount: this.cart?.priceBreakUp?.totalPrice,
      recordRef: this.batchId,
    };
    this.cartService.initiatePayment(data).subscribe((response) => {
      if (response && response.data) {
        this.stripePayment(response.data.secret);
        this.localStorage.setPaymentTrackId(response.data.secret);
        this.localStorage.setPaymentRef(response.data.ref);
      }
    });
  }

  private stripePayment(clientSecret: string): void {
    // this.cart = this.paymentInput.cart;
    this.stripe = environment.mockPayments
      ? createMockStripe()
      : Stripe(
          'pk_test_51PvVyfCi4WNLP4HqSXKaO25k1Sz5XtT8JQjsr5KAYBDb4hfXdHY5gxAtx6JgE1zm9faahqNj1sA4np0UiFvtogJl00ugrLHqFz',
        );
    const options = {
      clientSecret,
      // Fully customizable with appearance API.
      appearance: {
        /*...*/
      },
    };
    this.elements = this.stripe.elements(options);

    this.card = this.elements.create('payment');
    this.card.mount(this.cardElement?.nativeElement);
    this.card.addEventListener('change', ({ error }: any) => {
      this.cardErrors = error && error.message;
    });
    this.loading = false;
  }

  private verifyOrder() {
    this.loading = true;
    this.cartService
      .verifyOrder(this.batchId, this.customer)
      .subscribe((res: VerifyOrderResponse) => {
        if (res.success) {
          this.showError = false;
          this.processPayment();
        } else {
          this.showError = true;
          this.errorMessage = res.message;
          this.orderId = res.orderId;
          if (this.errorMessage && this.orderId) {
            const data: OrderData = {
              errMsg: this.errorMessage,
              orderId: this.orderId,
            };
            this.router.navigate(['/order-reason'], { state: { data: data } });
          } else {
            this.snackBar.open(
              this.translate.instant('GLOBAL.ERROR'),
              this.translate.instant('OK'),
              { duration: 5000 },
            );
          }
        }
        this.loading = false;
      });
  }

  async handleForm(e: any) {
    e.preventDefault();
    this.renderer.addClass(document.body, 'loading');
    this.paymentInProgress = true;
    this.verifyOrder();

    // this.cartService.updateRewards(this.usedCreditPoints);
  }

  private async processPayment() {
    try {
      const paymentResponse = await this.stripe.confirmPayment({
        elements: this.elements,
        paymentMethod: {
          card: this.card,
        },
        confirmParams: {
          return_url: `${window.location.origin}/payment`,
          // redirect: 'if_required'
        },
      });

      if (paymentResponse.error) {
        this.cardErrors = paymentResponse.error.message;

        // Re-enable the form
        this.renderer.removeClass(document.body, 'loading');
        this.paymentInProgress = false;
        return;
      }

      // Payment was successful, handle the response accordingly
      // this.cartService.updateRewards(this.usedCreditPoints);
    } catch (error: any) {
      this.renderer.removeClass(document.body, 'loading');
      this.paymentInProgress = false;
      this.cardErrors = error.message;
    }
  }

  private createOrder(): void {
    if (!this.cartItems) {
      return;
    }
    const data: CreateOrderReqBody = new CreateOrderReqBody().bindInput(
      this.paymentTrackId,
      this.paymentRef,
      this.cartItems,
      this.customer,
      this.enrollmentAnswers,
    );
    this.cartService
      .createOrder(data)
      .pipe(take(1))
      .subscribe((response) => {
        if (response.success) {
          this.router.navigateByUrl(`order/${response.orderId}`);
          this.localStorage.removeCartData();
        } else {
          this.hasError = true;
          if (response.message) this.openSnackBar(response.message);
        }
        this.loading = false;
      });
  }

  private createOrderWithUsedCreditPoints(usedCreditPoints: number): void {
    if (!this.cartItems) {
      return;
    }
    const data: CreateOrderReqBody = new CreateOrderReqBody().bindData(
      this.paymentTrackId,
      this.paymentRef,
      this.cartItems,
      this.customer,
      usedCreditPoints,
      this.enrollmentAnswers,
    );
    this.cartService
      .createOrder(data)
      .pipe(take(1))
      .subscribe((response) => {
        if (response.success) {
          this.router.navigateByUrl(`order/${response.orderId}`);
          this.localStorage.removeCartData();
          this.sessionService.removeUsedRewardPoints();
        } else {
          this.hasError = true;
          if (response.message) this.openSnackBar(response.message);
        }
        this.loading = false;
      });
  }

  public cancelPayment(): void {
    const confirmPopupRef: MatDialogRef<ConfirmationPopupComponent> =
      this.dialog.open(ConfirmationPopupComponent, {
        width: '500px',
        panelClass: ['custommodal', 'paymentConfirmationPopup'],
        disableClose: true,
      });

    confirmPopupRef.afterClosed().subscribe((response) => {
      if (response) {
        this.router.navigateByUrl('/checkout');
      }
    });
  }

  private openSnackBar(message: string): void {
    this.snackBar.open(message, 'X', { duration: 500 });
  }

  public ngOnDestroy() {
    if (this.getCartPreviewDataWithCreditPointsSub) {
      this.getCartPreviewDataWithCreditPointsSub.unsubscribe();
    }
    if (this.getCartPreviewDataSub) {
      this.getCartPreviewDataSub.unsubscribe();
    }
  }
}
