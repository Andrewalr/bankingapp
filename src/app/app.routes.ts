import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CustomersComponent } from './features/customers/customers';
import { AccountsComponent } from './features/accounts/accounts';
import { CustomerNewComponent } from './features/customer-new/customer-new';
import { CustomerEdit } from './features/customer-edit/customer-edit'; // ⬅️ EXACT export + path

export const routes: Routes = [
  { path: '', component: Home, title: 'Home' },

  // more specific first
  {
    path: 'customers/new',
    component: CustomerNewComponent,
    title: 'Add Customer',
  },
  {
    path: 'customers/:id/edit',
    component: CustomerEdit,
    title: 'Edit Customer',
  },

  // generic list after
  { path: 'customers', component: CustomersComponent, title: 'Customers' },

  { path: 'accounts', component: AccountsComponent, title: 'Accounts' },
  { path: '**', redirectTo: '' },
];
