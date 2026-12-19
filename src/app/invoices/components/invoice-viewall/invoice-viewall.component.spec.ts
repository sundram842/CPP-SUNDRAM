import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceViewallComponent } from './invoice-viewall.component';

describe('InvoiceViewallComponent', () => {
  let component: InvoiceViewallComponent;
  let fixture: ComponentFixture<InvoiceViewallComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InvoiceViewallComponent],
    });
    fixture = TestBed.createComponent(InvoiceViewallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
