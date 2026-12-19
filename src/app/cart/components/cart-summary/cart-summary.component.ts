import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PriceBreakup } from '../../models/price-breakup';
import { Subscription } from 'rxjs';
import { Reward } from 'src/app/global/models/reward-constant';
import {
  MemberService,
  SinglePointValueResponse,
} from 'src/app/global/services/members/member.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { UserData } from '../../models/cart-item';
import { Plan } from 'src/app/batch/models/plan';
import { CartPreviewReqBody } from '../../models/cart';
import { CartService } from '../../data-providers/cart.service';

@Component({
  selector: 'app-cart-summary',
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.scss'],
})
export class CartSummaryComponent {
  private getMemberRewardSub!: Subscription;

  public memberReward!: Reward;

  public rewardsLoading: boolean = false;

  public batchId!: number;

  public customer!: string;

  public plan!: Plan;

  public errorMessage?: string;

  public showError: boolean = false;

  @Input({ required: true }) summary?: PriceBreakup;

  @Input({ required: false }) id?: string;

  @Input({ required: false }) userData?: UserData;

  @Input({ required: false }) usableCreditPoints?: number;

  @Output() sendUsableCreditPoints = new EventEmitter<number>();

  public singlePointValue!: number;

  public totalReward!: number;

  public updatedValue!: number;

  public singlePointValueLoading: boolean = false;

  private getSinglePointValueSub!: Subscription;

  private getToggleOnCartPreviewSub!: Subscription;

  private getToggleOffCartPreviewSub!: Subscription;

  public cartLoading: boolean = false;

  constructor(
    private memberService: MemberService,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
    private cartService: CartService,
  ) {}

  public ngOnInit() {
    if (this.summary?.totalPrice) {
      this.updatedValue = this.summary?.totalPrice;
    }
    if (this.userData) {
      this.batchId = this.userData?.batchId;
      this.customer = this.userData?.customer;
      this.plan = this.userData.plan;
    }
    this.getSinglePointValue();
  }

  private getSinglePointValue(): void {
    this.singlePointValueLoading = true;
    if (this.id) {
      this.getSinglePointValueSub = this.memberService
        .getSinglePointValue()
        .subscribe({
          next: (res: SinglePointValueResponse) => {
            if (res?.success && res?.responseData) {
              this.showError = false;
              this.singlePointValue = res?.responseData?.singlePointValue;
              if (this.singlePointValue && this.usableCreditPoints) {
                this.totalReward =
                  this.usableCreditPoints * this.singlePointValue;
              }
            } else {
              this.showError = true;
              this.snackBar.open(
                this.translate.instant('GLOBAL.ERROR'),
                this.translate.instant('OK'),
                { duration: 5000 },
              );
              this.errorMessage = res.message;
            }
            this.singlePointValueLoading = false;
          },
          error(err) {
            console.log(err);
          },
        });
    }
  }

  public getToggleOnCartPreview(creditPoints: number): void {
    this.cartLoading = true;
    const data: CartPreviewReqBody = new CartPreviewReqBody().bindUserData(
      this.batchId,
      this.customer,
      creditPoints,
      this.plan,
    );
    this.getToggleOnCartPreviewSub = this.cartService
      .getCartPreviewData(data)
      .subscribe((response) => {
        if (response.success && response.cart) {
          this.showError = false;
          if (response.cart?.priceBreakUp?.totalPrice) {
            this.updatedValue = response.cart?.priceBreakUp?.totalPrice;
          }
          if (response.cart.usableCreditPoints) {
            this.emitCreditPoints(response.cart.usableCreditPoints);
          }
        } else {
          this.showError = true;
          this.errorMessage = response.message;
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
        }
        this.cartLoading = false;
      });
  }

  private emitCreditPoints(creditPoints: number) {
    this.sendUsableCreditPoints.emit(creditPoints);
  }

  public getToggleOffCartPreview(): void {
    this.cartLoading = true;
    const data: CartPreviewReqBody = new CartPreviewReqBody().bindInput(
      this.batchId,
      this.customer,
      this.plan,
    );
    this.getToggleOffCartPreviewSub = this.cartService
      .getCartPreviewData(data)
      .subscribe((response) => {
        if (response.success) {
          this.showError = false;
          if (response.cart?.priceBreakUp?.totalPrice) {
            this.updatedValue = response.cart?.priceBreakUp?.totalPrice;
          }
          this.emitCreditPoints(0);
        } else {
          this.showError = true;
          this.snackBar.open(
            this.translate.instant('GLOBAL.ERROR'),
            this.translate.instant('OK'),
            { duration: 5000 },
          );
          this.errorMessage = response.message;
        }
        this.cartLoading = false;
      });
  }

  public onToggleChange(value: MatSlideToggleChange): void {
    if (value.checked && this.usableCreditPoints) {
      this.getToggleOnCartPreview(this.usableCreditPoints);
    } else {
      this.getToggleOffCartPreview();
    }
  }

  public ngOnDestroy() {
    if (this.getSinglePointValueSub) {
      this.getSinglePointValueSub.unsubscribe();
    }
    if (this.getToggleOnCartPreviewSub) {
      this.getToggleOnCartPreviewSub.unsubscribe();
    }
    if (this.getToggleOffCartPreviewSub) {
      this.getToggleOffCartPreviewSub.unsubscribe();
    }
  }
}
