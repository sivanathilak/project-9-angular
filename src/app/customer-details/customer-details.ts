
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CustomerService } from '../services/customer';
import { Customer } from '../models/customer';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-customer-details',
  standalone: true,
  imports: [],
  templateUrl: './customer-details.html',
  styleUrl: './customer-details.css'
})
export class CustomerDetails {

  private route = inject(ActivatedRoute);
  private customerService = inject(CustomerService);

  customer: Customer | undefined;

  constructor() {
    this.route.paramMap
      .pipe(takeUntilDestroyed())
      .subscribe(params => {
        const id = params.get('id');

        this.customer = this.customerService
          .getCustomers()
          .find(customer => customer.customerId === id);
      });
  }
}
