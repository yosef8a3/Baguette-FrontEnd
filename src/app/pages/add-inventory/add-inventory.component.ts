import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-add-inventory',
  templateUrl: './add-inventory.component.html',
  styleUrls: ['./add-inventory.component.scss']
})
export class AddInventoryComponent {
  name = '';
  quantity = 0;
  unit = '';
  threshold = 0;

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    const body = {
      name: this.name,
      quantity: this.quantity,
      unit: this.unit,
      threshold: this.threshold
    };

    this.http.post(`${environment.apiUrl}/inventory`, body)
      .subscribe({
        next: () => {
          alert('✅ ماده اولیه اضافه شد');
          this.router.navigate(['/inventory']);
        },
        error: () => {
          alert('❌ خطا در ثبت ماده اولیه');
        }
      });
  }
}
