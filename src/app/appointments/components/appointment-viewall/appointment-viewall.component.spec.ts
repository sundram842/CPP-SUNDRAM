import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentViewallComponent } from './appointment-viewall.component';

describe('AppointmentViewallComponent', () => {
  let component: AppointmentViewallComponent;
  let fixture: ComponentFixture<AppointmentViewallComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppointmentViewallComponent],
    });
    fixture = TestBed.createComponent(AppointmentViewallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
