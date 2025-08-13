import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of, tap } from 'rxjs';

export type Account = {
  id: number | null; // may be null if API doesn't return one
  customerId: number | null;
  balance: number;
  interestRate: number; // 4.5 -> 4.5%
  type: string; // SAVINGS/CHECKING/...
};

@Injectable({ providedIn: 'root' })
export class AccountsService {
  private http = inject(HttpClient);
  private base = 'http://localhost:8080/api/accounts'; // adjust if your list is elsewhere

  /** unwraps common server shapes */
  private unwrap = (raw: any): any[] => {
    if (Array.isArray(raw)) return raw;
    if (Array.isArray(raw?.content)) return raw.content; // Page<T>
    if (Array.isArray(raw?._embedded?.accounts)) return raw._embedded.accounts; // HAL
    if (Array.isArray(raw?.data)) return raw.data; // custom
    return [];
  };

  list() {
    return this.http.get<any>('http://localhost:8080/api/accounts').pipe(
      tap((r) => console.log('ACCOUNTS raw →', r)),
      map((raw) =>
        Array.isArray(raw)
          ? raw
          : Array.isArray(raw?.content)
          ? raw.content
          : Array.isArray(raw?._embedded?.accounts)
          ? raw._embedded.accounts
          : Array.isArray(raw?.data)
          ? raw.data
          : []
      ),
      map((rows) =>
        rows.map((x: any) => ({
          id:
            (typeof x?.accountId === 'number'
              ? x.accountId
              : Number(x?.accountId)) || null,
          customerId: x?.customerId != null ? Number(x.customerId) : null, // may be missing
          balance: Number(x?.balance ?? x?.accountBalance ?? 0),
          type: String(x?.accountType ?? x?.type ?? ''),
          interestRate: x?.interestRate != null ? Number(x.interestRate) : null, // may be missing
        }))
      ),
      catchError((err) => {
        console.error('Load accounts failed', err);
        return of([] as Account[]);
      })
    );
  }
}
