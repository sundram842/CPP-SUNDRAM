import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberAppointmentListComponent } from './member-appointment-list.component';

describe('MemberAppointmentListComponent', () => {
  let component: MemberAppointmentListComponent;
  let fixture: ComponentFixture<MemberAppointmentListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MemberAppointmentListComponent],
    });
    fixture = TestBed.createComponent(MemberAppointmentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
