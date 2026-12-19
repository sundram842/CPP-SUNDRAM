import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResponsiveChangePasswordComponent } from './responsive-change-password.component';

describe('ResponsiveChangePasswordComponent', () => {
  let component: ResponsiveChangePasswordComponent;
  let fixture: ComponentFixture<ResponsiveChangePasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResponsiveChangePasswordComponent],
    });
    fixture = TestBed.createComponent(ResponsiveChangePasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
