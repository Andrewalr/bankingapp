import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  AddressDto,
  CustomersService,
  NewCustomerDto,
} from '../customers/customer.service';
import { catchError, finalize, of, shareReplay, switchMap, tap } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-customer-new',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './customer-new.html',
  styleUrls: ['./customer-new.scss'],
})
export class CustomerNewComponent {
  private fb = inject(FormBuilder);
  private api = inject(CustomersService);
  private router = inject(Router);

  submitted = false;
  saving = signal(false);
  result$ = of([] as any[]);

  // provinces + customer types for selects
  readonly provinces = [
    'AB',
    'BC',
    'MB',
    'NB',
    'NL',
    'NS',
    'NT',
    'NU',
    'ON',
    'PE',
    'QC',
    'SK',
    'YT',
  ];
  readonly customerTypes: Array<NewCustomerDto['customerType']> = [
    'PERSON',
    'COMPANY',
  ];

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    customerType: ['PERSON', Validators.required], // ✅ REQUIRED
    address: this.fb.group({
      streetNumber: ['', Validators.required],
      postalCode: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[A-Za-z]\d[A-Za-z][ ]?\d[A-Za-z]\d$/),
        ],
      ],
      city: ['', Validators.required],
      province: ['', Validators.required],
    }),
  });

  get f() {
    return this.form.controls as any;
  }
  get a() {
    return (this.form.get('address') as any).controls;
  }

  save() {
    this.submitted = true;
    if (this.form.invalid) return;
    const v = this.form.getRawValue() as {
      name: string;
      customerType: 'PERSON' | 'COMPANY';
      address: AddressDto;
    };
    this.api.create(v).subscribe(/* … */);
  }
}
