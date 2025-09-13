import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

interface Customer {
  id: string;
  name: string;
  phoneNumber: string;
  limit: number;
  dueDate: string;
  balance: number;
}

@Component({
  selector: 'app-customers-list',
  templateUrl: './customers-list.component.html',
  styleUrls: ['./customers-list.component.scss']
})
export class CustomersListComponent implements OnInit {
  customers: Customer[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.http.get<Customer[]>(`${environment.apiUrl}/customers`)
      .subscribe({
        next: (res) => {
          this.customers = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری لیست مشتری‌ها';
          this.loading = false;
        }
      });
  }

  viewDetails(id: string) {
    this.router.navigate(['/customers', id]);
  }

  addCustomer() {
    this.router.navigate(['/customers/add']);
  }
}
