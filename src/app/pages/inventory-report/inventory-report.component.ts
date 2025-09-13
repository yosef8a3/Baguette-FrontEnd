import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface InventoryReport {
  name: string;
  quantity: number;
  unit: string;
  threshold: number;
}

@Component({
  selector: 'app-inventory-report',
  templateUrl: './inventory-report.component.html',
  styleUrls: ['./inventory-report.component.scss']
})
export class InventoryReportComponent implements OnInit {
  report: InventoryReport[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<InventoryReport[]>(`${environment.apiUrl}/reports/inventory`)
      .subscribe({
        next: (res) => {
          this.report = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری گزارش انبار';
          this.loading = false;
        }
      });
  }
}
