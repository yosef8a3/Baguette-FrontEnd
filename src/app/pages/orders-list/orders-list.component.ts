import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface Order {
  id: string;
  customerName: string;
  status: string;
  paymentStatus: string;
  total: number;
}

@Component({
  selector: 'app-orders-list',
  templateUrl: './orders-list.component.html',
  styleUrls: ['./orders-list.component.scss']
})
export class OrdersListComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Order[]>(`${environment.apiUrl}/orders`)
      .subscribe({
        next: (res) => {
          this.orders = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری سفارش‌ها';
          this.loading = false;
        }
      });
  }
}
