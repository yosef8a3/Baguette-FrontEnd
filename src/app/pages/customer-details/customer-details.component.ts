import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface Order {
  id: string;
  status: string;
  paymentStatus: string;
  total: number;
}

interface Customer {
  id: string;
  name: string;
  PhoneNumber: string;
  Limit: number;
  dueDate: string;
  balance: number;
  orders: Order[];
}

@Component({
  selector: 'app-customer-details',
  templateUrl: './customer-details.component.html',
  styleUrls: ['./customer-details.component.scss']
})
export class CustomerDetailsComponent implements OnInit {
  customer?: Customer;
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.http.get<Customer>(`${environment.apiUrl}/customers/${id}`)
        .subscribe({
          next: (res) => {
            this.customer = res;
            this.loading = false;
          },
          error: () => {
            this.error = 'خطا در دریافت اطلاعات مشتری';
            this.loading = false;
          }
        });
    }
  }
}
