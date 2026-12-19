import { Injectable } from '@angular/core';
import { Adapter } from '../utils/adapter';

export class Term {
  tenantId?: number;

  tenantStatus?: string;

  policyName!: string;

  policyContent!: string;

  policyStatus!: string;
}

@Injectable({
  providedIn: 'root',
})
export class TermAdapter implements Adapter<Term> {
  adapt(data: any): Term {
    const term = new Term();
    try {
      term.tenantId = data.tenantId;
      term.tenantStatus = data.tenantStatus;
      term.policyContent = data.policyContent;
      term.policyName = data.policyName;
      term.policyStatus = data.policyStatus;
    } catch (e) {
      console.log(e);
    }
    return term;
  }
}
