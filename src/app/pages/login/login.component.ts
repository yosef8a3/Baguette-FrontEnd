import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    const body = { username: this.username, password: this.password };

    this.http.post<{ token: string }>(`${environment.apiUrl}/auth/login`, body)
      .subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token);

          try {
            const decoded: any = jwtDecode(res.token);
            const role = decoded.role;

            if (role === 'Admin') {
              this.router.navigate(['/dashboard']);   // ✅ هدایت به داشبورد
            } else if (role === 'Customer') {
              this.router.navigate(['/my-orders']);   // ✅ هدایت مشتری
            } else {
              this.error = 'نقش کاربر ناشناخته است';
            }
          } catch {
            this.error = 'توکن معتبر نیست';
          }
        },
        error: () => {
          this.error = 'نام کاربری یا رمز عبور اشتباه است';
        }
      });
  }
}
