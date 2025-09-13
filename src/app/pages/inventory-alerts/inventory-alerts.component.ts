import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface InventoryAlert {
  name: string;
  quantity: number;
  unit: string;
}

@Component({
  selector: 'app-inventory-alerts',
  templateUrl: './inventory-alerts.component.html',
  styleUrls: ['./inventory-alerts.component.scss']
})
export class InventoryAlertsComponent implements OnInit {
  alerts: InventoryAlert[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<InventoryAlert[]>(`${environment.apiUrl}/notifications/inventory`)
      .subscribe({
        next: (res) => {
          this.alerts = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در دریافت هشدارهای انبار';
          this.loading = false;
        }
      });
  }
}
