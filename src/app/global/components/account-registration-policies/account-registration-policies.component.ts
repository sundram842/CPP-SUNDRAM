import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { TermService } from '../../services/term-service/term.service';
import { TermConstants } from '../../constants/term';

@Component({
  selector: 'app-account-registration-policies',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './account-registration-policies.component.html',
  styleUrls: ['./account-registration-policies.component.scss'],
})
export class AccountRegistrationPoliciesComponent {
  public accountRegistrationPolicies!: SafeHtml;

  private accountRegistrationSub!: Subscription;

  private termsCons = TermConstants;

  constructor(
    private readonly termService: TermService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    this.getAccountRegistrationPolicies(this.termsCons.ACCOUNT_REGISTRATION);
    document.body.style.backgroundColor = 'var(--color1)';
  }

  public getAccountRegistrationPolicies(context: string) {
    this.accountRegistrationSub = this.termService
      .getTerms(context)
      .subscribe((res: any) => {
        this.accountRegistrationPolicies =
          this.sanitizer.bypassSecurityTrustHtml(res?.data?.policyContent);
      });
  }

  ngOnDestroy() {
    document.body.style.backgroundColor = '';
    if (this.accountRegistrationSub) {
      this.accountRegistrationSub.unsubscribe();
    }
  }
}
