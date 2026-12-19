import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import {
  TermResponse,
  TermService,
} from '../../services/term-service/term.service';
import { TermConstants } from '../../constants/term';
@Component({
  selector: 'app-term-and-condition',
  standalone: true,
  templateUrl: './term-and-condition.component.html',
  styleUrls: ['./term-and-condition.component.scss'],
  imports: [CommonModule, TranslateModule],
})
export class TermAndConditionComponent {
  public termPolicies!: SafeHtml;

  private termPoliciesSub!: Subscription;

  private termsCons = TermConstants;

  constructor(
    private readonly termService: TermService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    this.getAccountRegistrationPolicies(this.termsCons.TERMS_AND_CONDITIONS);
    document.body.style.backgroundColor = 'var(--color1)';
  }

  public getAccountRegistrationPolicies(context: string) {
    this.termPoliciesSub = this.termService
      .getTerms(context)
      .subscribe((res: TermResponse) => {
        this.termPolicies = this.sanitizer.bypassSecurityTrustHtml(
          res?.data?.policyContent ?? '',
        );
      });
  }

  ngOnDestroy() {
    document.body.style.backgroundColor = '';
    if (this.termPoliciesSub) {
      this.termPoliciesSub.unsubscribe();
    }
  }
}
