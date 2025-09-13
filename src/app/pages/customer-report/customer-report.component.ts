import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface CustomerReport {
  customerName: string;
  totalOrders: number;
  totalSpent: number;
  balance: number;
}

@Component({
  selector: 'app-customer-report',
  templateUrl: './customer-report.component.html',
  styleUrls: ['./customer-report.component.scss']
})
export class CustomerReportComponent implements OnInit {
  report: CustomerReport[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<CustomerReport[]>(`${environment.apiUrl}/reports/customers`)
      .subscribe({
        next: (res) => {
          this.report = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری گزارش مشتریان';
          this.loading = false;
        }
      });
  }
}
