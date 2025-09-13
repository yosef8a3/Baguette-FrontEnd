import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

interface Recipe {
  productId: string;
  productName: string;
  ingredients: Ingredient[];
}

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.scss']
})
export class RecipesComponent implements OnInit {
  recipes: Recipe[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Recipe[]>(`${environment.apiUrl}/recipes`)
      .subscribe({
        next: (res) => {
          this.recipes = res;
          this.loading = false;
        },
        error: () => {
          this.error = 'خطا در بارگذاری دستور پخت‌ها';
          this.loading = false;
        }
      });
  }
}
