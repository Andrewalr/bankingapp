import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CustomersService, Customer } from './customer.service';
import {
  Subject,
  catchError,
  of,
  shareReplay,
  startWith,
  switchMap,
} from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-customers',
  imports: [CommonModule, RouterLink, AsyncPipe],
  templateUrl: './customers.html',
  styleUrls: ['./customers.scss'],
})
export class CustomersComponent {
  private api = inject(CustomersService);

  placeholderRows = Array.from({ length: 6 });

  // 🔁 trigger reloads after create/delete/etc.
  private reload$ = new Subject<void>();

  // Let the async pipe subscribe and refresh when reload$ emits
  customers$ = this.reload$.pipe(
    startWith(void 0),
    switchMap(() => this.api.list()),
    catchError((err) => {
      console.error('Load customers failed', err);
      return of([] as Customer[]);
    }),
    shareReplay(1)
  );

  onDelete(c: Customer) {
    if (c.id == null) return;
    const ok = confirm(`Delete customer "${c.name}" (ID ${c.id})?`);
    if (!ok) return;

    this.api.delete(c.id).subscribe({
      next: () => this.reload$.next(),
      error: (err) => {
        console.error('Delete failed', err);
        alert('Delete failed. Check the console/network for details.');
      },
    });
  }
}
