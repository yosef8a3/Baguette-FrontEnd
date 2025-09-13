import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-add-customer',
  templateUrl: './add-customer.component.html',
  styleUrls: ['./add-customer.component.scss']
})
export class AddCustomerComponent {
  name = '';
  PhoneNumber = '';
  Limit = 0;
  dueDate = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    const body = {
      name: this.name,
      phoneNumber: this.PhoneNumber,
      Limit: this.Limit,
      dueDate: this.dueDate
    };

    this.http.post(`${environment.apiUrl}/customers`, body)
      .subscribe({
        next: () => {
          alert('✅ مشتری جدید اضافه شد');
          this.router.navigate(['/customers']);
        },
        error: () => {
          alert('❌ خطا در ثبت مشتری');
        }
      });
  }
}
