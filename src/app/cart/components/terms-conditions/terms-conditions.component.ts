import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { TermConstants } from 'src/app/global/constants/term';
import {
  TermResponse,
  TermService,
} from 'src/app/global/services/term-service/term.service';

@Component({
  selector: 'app-terms-conditions',
  templateUrl: './terms-conditions.component.html',
  styleUrls: ['./terms-conditions.component.scss'],
})
export class TermsConditionsComponent {
  private payment!: string;

  public safePayment!: SafeHtml;

  private paymentPolicies!: Subscription;

  private termsCons = TermConstants;

  constructor(
    private translate: TranslateService,
    private readonly termService: TermService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    this.getPaymentPolicies(this.termsCons.PAYMENT);
    document.body.style.backgroundColor = 'var(--color1)';
  }

  public getPaymentPolicies(context: string) {
    this.paymentPolicies = this.termService
      .getTerms(context)
      .subscribe((res: TermResponse) => {
        this.payment = res?.data?.policyContent ?? '';
        this.safePayment = this.sanitizer.bypassSecurityTrustHtml(this.payment);
      });
  }

  ngOnDestroy() {
    document.body.style.backgroundColor = '';
    if (this.paymentPolicies) {
      this.paymentPolicies.unsubscribe();
    }
  }
}
