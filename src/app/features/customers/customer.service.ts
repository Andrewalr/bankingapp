// src/app/features/customers/customer.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export type CustomerType = 'PERSON' | 'COMPANY';

export type AddressDto = {
  streetNumber: string;
  postalCode: string;
  city: string;
  province: string;
};

export type NewCustomerDto = {
  name: string;
  customerType: CustomerType; // ✅ REQUIRED by backend
  address: AddressDto;
};

export type UpdateCustomerDto = NewCustomerDto; // same shape for PUT

// UI shape for tables/forms
export type Customer = {
  id: number | null; // maps from backend "customerId"
  name: string;
  address: AddressDto | null;
};

@Injectable({ providedIn: 'root' })
export class CustomersService {
  private http = inject(HttpClient);
  private base = `http://localhost:8080/api/customers`;

  create(payload: NewCustomerDto): Observable<Customer> {
    return this.http.post<any>(this.base, payload).pipe(
      map(
        (r) =>
          ({
            id: r?.customerId ?? null,
            name: r?.name ?? '',
            address: r?.address ?? null,
          } as Customer)
      )
    );
  }

  list(): Observable<Customer[]> {
    return this.http.get<any[]>(this.base).pipe(
      map((rows) =>
        (rows ?? []).map(
          (r) =>
            ({
              id: r?.customerId ?? null,
              name: r?.name ?? '',
              address: r?.address ?? null,
            } as Customer)
        )
      )
    );
  }

  get(id: number): Observable<Customer> {
    return this.http.get<any>(`${this.base}/${id}`).pipe(
      map(
        (r) =>
          ({
            id: r?.customerId ?? null,
            name: r?.name ?? '',
            address: r?.address ?? null,
          } as Customer)
      )
    );
  }

  // PUT expects the same DTO as POST (name, customerType, address)
  update(id: number, payload: UpdateCustomerDto): Observable<Customer> {
    return this.http.put<any>(`${this.base}/${id}`, payload).pipe(
      map(
        (r) =>
          ({
            id: r?.customerId ?? null,
            name: r?.name ?? '',
            address: r?.address ?? null,
          } as Customer)
      )
    );
  }

  // keep delete
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
