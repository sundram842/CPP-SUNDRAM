import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrialJoinedComponent } from './trial-joined.component';

describe('TrialJoinedComponent', () => {
  let component: TrialJoinedComponent;
  let fixture: ComponentFixture<TrialJoinedComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrialJoinedComponent],
    });
    fixture = TestBed.createComponent(TrialJoinedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
