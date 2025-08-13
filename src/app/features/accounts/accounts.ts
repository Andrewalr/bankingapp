import { Component, inject, signal } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AccountsService, Account } from './accounts.service';
import { catchError, finalize, of, shareReplay } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-accounts',
  imports: [CommonModule, AsyncPipe],
  templateUrl: './accounts.html',
  styleUrls: ['./accounts.scss'],
})
export class AccountsComponent {
  private api = inject(AccountsService);
  loading = signal(true);

  accounts$ = this.api.list().pipe(
    finalize(() => this.loading.set(false)),
    catchError(() => of([] as Account[])),
    shareReplay(1)
  );

  trackById = (_: number, a: Account) => a.id ?? _;
}
