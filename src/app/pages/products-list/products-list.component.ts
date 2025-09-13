import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface Product {
  id: string;
  name: string;
  price: number;
}

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Product[]>(`${environment.apiUrl}/products`)
      .subscribe({
        next: (res) => {
          this.products = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری محصولات';
          this.loading = false;
        }
      });
  }
}
