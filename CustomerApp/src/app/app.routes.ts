import { Routes } from '@angular/router';
import { CustomerListComponent } from './customer/customer-list.component';
import { CustomerDetailsComponent } from './customer/customer-details.component';
import { CustomerFormComponent } from './customer/customer-form.component';
import { CustomerDeleteComponent } from './customer/customer-delete.component';

export const routes: Routes = [
  { path: '', component: CustomerListComponent },
  { path: 'details/:id', component: CustomerDetailsComponent },
  { path: 'create', component: CustomerFormComponent },
  { path: 'edit/:id', component: CustomerFormComponent },
  { path: 'delete/:id', component: CustomerDeleteComponent },
];
