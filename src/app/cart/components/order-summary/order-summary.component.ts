import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../data-providers/cart.service';
import { take } from 'rxjs/operators';
import { Order } from '../../models/order';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CartModule } from '../../cart.module';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { ItemType } from '../../models/cart-item';
import { SessionService } from 'src/app/global/services/session-service/session.service';
import { CommonService } from 'src/app/global/shared/data-providers/common.service';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Subscription } from 'rxjs';
const mediaQuery = '(max-width: 540px)';
@Component({
  selector: 'app-order-summary',
  templateUrl: './order-summary.component.html',
  styleUrls: ['./order-summary.component.scss'],
  standalone: true,
  imports: [TranslateModule, CartModule, CommonModule, SharedModule],
})
export class OrderSummaryComponent implements OnInit, OnDestroy {
  public order?: Order;

  public orderLoading: boolean = false;

  public showError: boolean = false;

  public errorMessage?: string;

  public itemType: typeof ItemType = ItemType;

  public isSmallScreen = false;

  public getOrderDetailSub!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService,
    private router: Router,
    private localStorage: SessionService,
    private translate: TranslateService,
    private commonService: CommonService,
    private breakpointObserver: BreakpointObserver,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((response) => {
      if (response && response.orderId) {
        this.getOrderDetails(response.orderId);
      }
    });

    this.setPageTitle();
    this.breakpointObserver.observe([mediaQuery]).subscribe((state) => {
      this.isSmallScreen = state.matches;
    });
  }

  public setPageTitle(): void {
    const title = this.translate.instant('PAYMENT.ORDER_SUMMARY');
    this.commonService.updateHeader({ title: title });
  }

  private getOrderDetails(orderId: string): void {
    this.orderLoading = true;
    this.getOrderDetailSub = this.cartService
      .getOrderDetails(orderId)
      .pipe(take(1))
      .subscribe((response) => {
        if (response.success) {
          this.showError = false;
          this.order = response.order;
        } else {
          //todo: need to handle
          this.showError = true;
          this.errorMessage = response.message;
        }
        this.orderLoading = false;
      });
  }

  public navigateToClasses(): void {
    const slug = this.localStorage.getSlug();
    if (slug) {
      this.router.navigateByUrl(`/classes/${slug}`);
    } else {
      this.router.navigateByUrl('locations');
    }
  }

  ngOnDestroy() {
    if (this.getOrderDetailSub) {
      this.getOrderDetailSub.unsubscribe();
    }
  }
}
