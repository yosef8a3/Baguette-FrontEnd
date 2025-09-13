import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface SalesReport {
  date: string;
  totalOrders: number;
  totalRevenue: number;
}

@Component({
  selector: 'app-sales-report',
  templateUrl: './sales-report.component.html',
  styleUrls: ['./sales-report.component.scss']
})
export class SalesReportComponent implements OnInit {
  report: SalesReport[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<SalesReport[]>(`${environment.apiUrl}/reports/sales`)
      .subscribe({
        next: (res) => {
          this.report = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری گزارش فروش';
          this.loading = false;
        }
      });
  }
}
