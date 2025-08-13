import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CustomersService, AddressDto } from '../customers/customer.service';
import { catchError, finalize, map, of, switchMap, tap, take } from 'rxjs';

@Component({
  standalone: true,
  selector: 'customer-edit',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './customer-edit.html',
  styleUrls: ['./customer-edit.scss'],
})
export class CustomerEdit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(CustomersService);

  // top-level fields
  loading = signal(true);
  saving = signal(false);
  submitted = false;
  saveError = signal<string | null>(null); // ⬅️ add this
  readonly customerTypes: ('PERSON' | 'COMPANY')[] = ['PERSON', 'COMPANY'];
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

  id: number | null = null;
  customerName = ''; // display-only

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    customerType: ['PERSON', Validators.required], // ✅ include in form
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

  constructor() {
    this.loading.set(true);

    this.route.paramMap
      .pipe(
        take(1), // ⬅️ complete after first paramMap
        map((params) => {
          const raw = params.get('id');
          const id = raw != null ? Number(raw) : NaN;
          this.id = Number.isFinite(id) ? id : null;
          return this.id;
        }),
        switchMap((id) => (id != null ? this.api.get(id) : of(null))),
        tap((c) => {
          if (!c) return;
          this.form.patchValue({
            name: c.name ?? '',
            // customerType: (load from localStorage if you cached it on create) ?? 'PERSON',
            address: {
              streetNumber: c.address?.streetNumber ?? '',
              postalCode: c.address?.postalCode ?? '',
              city: c.address?.city ?? '',
              province: c.address?.province ?? '',
            },
          });
        }),
        finalize(() => this.loading.set(false)) // ✅ will run now
      )
      .subscribe();
  }

  save() {
    this.submitted = true;
    this.saveError.set(null);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.id == null) return;

    const raw = this.form.getRawValue() as {
      name: string;
      customerType: 'PERSON' | 'COMPANY';
      address: AddressDto;
    };

    this.saving.set(true);

    this.api
      .update(this.id, {
        id: this.id,
        name: raw.name,
        customerType: raw.customerType, // PERSON | COMPANY
        address: { ...raw.address },
      } as any)
      .subscribe({
        next: () => this.router.navigateByUrl('/customers'),
        error: (err) =>
          this.saveError.set(
            err?.error?.message || err?.message || 'Update failed'
          ),
        complete: () => this.saving.set(false),
      });
  }
}
