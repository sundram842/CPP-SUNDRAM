import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountRegistrationPoliciesComponent } from './account-registration-policies.component';

describe('CoountRegistrationPoliciesComponent', () => {
  let component: AccountRegistrationPoliciesComponent;
  let fixture: ComponentFixture<AccountRegistrationPoliciesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccountRegistrationPoliciesComponent],
    });
    fixture = TestBed.createComponent(AccountRegistrationPoliciesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
