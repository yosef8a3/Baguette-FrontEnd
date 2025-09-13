import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss']
})
export class AddProductComponent {
  name = '';
  price = 0;

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    const body = { name: this.name, price: this.price };

    this.http.post(`${environment.apiUrl}/products`, body)
      .subscribe({
        next: () => {
          alert('✅ محصول جدید اضافه شد');
          this.router.navigate(['/products']);
        },
        error: () => {
          alert('❌ خطا در ثبت محصول');
        }
      });
  }
}
