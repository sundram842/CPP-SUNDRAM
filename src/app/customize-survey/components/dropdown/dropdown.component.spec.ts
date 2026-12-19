import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyDropdownComponent } from './dropdown.component';

describe('SurveyDropdownComponent', () => {
  let component: SurveyDropdownComponent<any>;
  let fixture: ComponentFixture<SurveyDropdownComponent<any>>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SurveyDropdownComponent],
    });
    fixture = TestBed.createComponent(SurveyDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
