
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CustomerService } from '../services/customer';
import { Customer } from '../models/customer';

@Component({
  selector: 'app-p6-crud',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './p6-crud.html',
  styleUrl: './p6-crud.css'
})
export class P6Crud {

  private customerService = inject(CustomerService);

  customers: Customer[] = this.customerService.getCustomers();

  showForm = false;
  isEditing = false;

  formCustomer: Customer = this.emptyCustomer();

  emptyCustomer(): Customer {
    return {
      customerId: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    };
  }

  // CREATE: Open the Add Customer form
  openAdd(): void {
    this.formCustomer = this.emptyCustomer();
    this.isEditing = false;
    this.showForm = true;
  }

  // UPDATE: Open the Edit Customer form
  openEdit(customer: Customer): void {
    this.formCustomer = { ...customer };
    this.isEditing = true;
    this.showForm = true;
  }

  // CREATE OR UPDATE: Save customer information
  saveCustomer(): void {

    if (this.isEditing) {
      this.customerService.updateCustomer(this.formCustomer);
    } else {
      const exists = this.customers.some(
        customer => customer.customerId === this.formCustomer.customerId
      );

      if (exists) {
        alert('A customer with this ID already exists.');
        return;
      }

      this.customerService.addCustomer({ ...this.formCustomer });
    }

    this.closeForm();
  }

  // DELETE: Remove a customer
  deleteCustomer(index: number): void {
    this.customerService.deleteCustomer(index);
  }

  // CLOSE: Hide the Add/Edit form
  closeForm(): void {
    this.showForm = false;
  }
}
