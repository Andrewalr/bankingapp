import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerNew } from './customer-new';

describe('CustomerNew', () => {
  let component: CustomerNew;
  let fixture: ComponentFixture<CustomerNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerNew]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerNew);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
