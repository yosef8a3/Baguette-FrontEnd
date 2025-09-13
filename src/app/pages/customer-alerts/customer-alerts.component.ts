import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface CustomerAlert {
  customerName: string;
  type: string; // "بدهی" یا "سفارش معوق"
  message: string;
}

@Component({
  selector: 'app-customer-alerts',
  templateUrl: './customer-alerts.component.html',
  styleUrls: ['./customer-alerts.component.scss']
})
export class CustomerAlertsComponent implements OnInit {
  alerts: CustomerAlert[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<CustomerAlert[]>(`${environment.apiUrl}/notifications/customers`)
      .subscribe({
        next: (res) => {
          this.alerts = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در دریافت هشدارهای مشتریان';
          this.loading = false;
        }
      });
  }
}
