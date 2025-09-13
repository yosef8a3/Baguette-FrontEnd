import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-add-order',
  templateUrl: './add-order.component.html',
  styleUrls: ['./add-order.component.scss']
})
export class AddOrderComponent {
  productId = '';
  quantity = 1;

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    const body = {
      productId: this.productId,
      quantity: this.quantity
    };

    this.http.post(`${environment.apiUrl}/orders`, body)
      .subscribe({
        next: () => {
          alert('✅ سفارش ثبت شد');
          this.router.navigate(['/my-orders']);
        },
        error: () => {
          alert('❌ خطا در ثبت سفارش');
        }
      });
  }
}
