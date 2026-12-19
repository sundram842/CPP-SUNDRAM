import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceDashletComponent } from './invoice-dashlet.component';

describe('InvoiceDashletComponent', () => {
  let component: InvoiceDashletComponent;
  let fixture: ComponentFixture<InvoiceDashletComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InvoiceDashletComponent],
    });
    fixture = TestBed.createComponent(InvoiceDashletComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
