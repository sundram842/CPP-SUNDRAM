import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlotSelectionCardComponent } from './slot-selection-card.component';

describe('SlotSelectionCardComponent', () => {
  let component: SlotSelectionCardComponent;
  let fixture: ComponentFixture<SlotSelectionCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SlotSelectionCardComponent],
    });
    fixture = TestBed.createComponent(SlotSelectionCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
