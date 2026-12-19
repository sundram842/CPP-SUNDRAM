import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContinueOnboardingPopupComponent } from './continue-onboarding-popup.component';

describe('ContinueOnboardingPopupComponent', () => {
  let component: ContinueOnboardingPopupComponent;
  let fixture: ComponentFixture<ContinueOnboardingPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ContinueOnboardingPopupComponent],
    });
    fixture = TestBed.createComponent(ContinueOnboardingPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
