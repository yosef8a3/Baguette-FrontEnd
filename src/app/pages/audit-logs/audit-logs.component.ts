import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface AuditLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
}

@Component({
  selector: 'app-audit-logs',
  templateUrl: './audit-logs.component.html',
  styleUrls: ['./audit-logs.component.scss']
})
export class AuditLogsComponent implements OnInit {
  logs: AuditLog[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<AuditLog[]>(`${environment.apiUrl}/auditlogs`)
      .subscribe({
        next: (res) => {
          this.logs = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری تاریخچه عملیات';
          this.loading = false;
        }
      });
  }
}
