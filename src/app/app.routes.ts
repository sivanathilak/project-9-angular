import { Routes } from '@angular/router';
import { CustomerDetails } from './customer-details/customer-details';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    children: []
  },
  {
    path: 'customer/:id',
    component: CustomerDetails
  }
];