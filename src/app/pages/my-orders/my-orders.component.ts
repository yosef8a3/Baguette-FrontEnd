import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface Order {
  id: string;
  status: string;
  paymentStatus: string;
  total: number;
}

@Component({
  selector: 'app-my-orders',
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.scss']
})
export class MyOrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Order[]>(`${environment.apiUrl}/orders/my`)
      .subscribe({
        next: (res) => {
          this.orders = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری سفارش‌های شما';
          this.loading = false;
        }
      });
  }
}
