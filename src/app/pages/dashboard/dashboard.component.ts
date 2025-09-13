import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface DashboardReport {
  ordersToday: number;
  revenueToday: number;
  unpaidOrders: number;
  overdueOrders: number;
  lowStockItems: string[];
}

interface DashboardResponse {
  messages: string[];
  result: {
    label: string;
    data: DashboardReport;
  };
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  report?: DashboardReport;
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<DashboardResponse>(`${environment.apiUrl}/dashboard`, { headers })
      .subscribe({
        next: (res) => {
          this.report = res.result.data;  // 👈 داده واقعی داخل result.data هست
          this.loading = false;
        },
        error: () => {
          this.error = '❌ خطا در بارگذاری داشبورد';
          this.loading = false;
        }
      });
  }
}
