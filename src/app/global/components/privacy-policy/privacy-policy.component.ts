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
  selector: 'app-privacy-policy',
  standalone: true,
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss'],
  imports: [CommonModule, TranslateModule],
})
export class PrivacyPolicyComponent {
  public privacyPolicies!: SafeHtml;

  private privacySub!: Subscription;

  private termsCons = TermConstants;

  constructor(
    private readonly termService: TermService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    this.getPrivacy(this.termsCons.PRIVACY);
    document.body.style.backgroundColor = 'var(--color1)';
  }

  public getPrivacy(context: string) {
    this.privacySub = this.termService
      .getTerms(context)
      .subscribe((res: TermResponse) => {
        this.privacyPolicies = this.sanitizer.bypassSecurityTrustHtml(
          res?.data?.policyContent ?? '',
        );
      });
  }

  ngOnDestroy() {
    document.body.style.backgroundColor = '';
    if (this.privacySub) {
      this.privacySub.unsubscribe();
    }
  }
}
