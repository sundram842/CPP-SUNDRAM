import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberDashletComponent } from './member-dashlet.component';

describe('MemberDashletComponent', () => {
  let component: MemberDashletComponent;
  let fixture: ComponentFixture<MemberDashletComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MemberDashletComponent],
    });
    fixture = TestBed.createComponent(MemberDashletComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
