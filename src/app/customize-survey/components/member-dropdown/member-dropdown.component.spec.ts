import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyMemberDropdownComponent } from './member-dropdown.component';

describe('MembersDropdownComponent', () => {
  let component: SurveyMemberDropdownComponent;
  let fixture: ComponentFixture<SurveyMemberDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SurveyMemberDropdownComponent],
    });
    fixture = TestBed.createComponent(SurveyMemberDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
