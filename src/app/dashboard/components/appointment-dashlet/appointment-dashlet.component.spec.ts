import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentDashletComponent } from './appointment-dashlet.component';

describe('AppointmentDashletComponent', () => {
  let component: AppointmentDashletComponent;
  let fixture: ComponentFixture<AppointmentDashletComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppointmentDashletComponent],
    });
    fixture = TestBed.createComponent(AppointmentDashletComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
