import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface DashboardReport {
  todayOrders: number;
  todayRevenue: number;
  unpaidOrders: number;
  overdueOrders: number;
  lowInventory: { name: string; quantity: number; unit: string }[];
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  report?: DashboardReport;
  loading: boolean = true;
  error: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<DashboardReport>(`${environment.apiUrl}/dashboard`, { headers })
      .subscribe({
        next: (res) => {
          this.report = res;
          this.loading = false;
        },
        error: () => {
          this.error = '❌ خطا در بارگذاری داشبورد';
          this.loading = false;
        }
      });
  }
}
