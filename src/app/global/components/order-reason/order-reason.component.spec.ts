import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderReasonComponent } from './order-reason.component';

describe('OrderReasonComponent', () => {
  let component: OrderReasonComponent;
  let fixture: ComponentFixture<OrderReasonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [OrderReasonComponent],
    });
    fixture = TestBed.createComponent(OrderReasonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
