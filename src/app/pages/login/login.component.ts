import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from '../../../environments/environment';
import { jwtDecode } from 'jwt-decode';

interface LoginResponse {
  messages: string[];
  result: {
    message: string;
    data: {
      token: string;
      role: string | number;
    };
  };
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  onSubmit() {
    const body = { username: this.username, password: this.password };

    this.http.post<LoginResponse>(`${environment.apiUrl}/Login/login`, body).subscribe({
      next: (res) => {
        const token = res.result?.data?.token;

        if (!token) {
          this.error = 'توکن دریافت نشد';
          return;
        }

        // ذخیره توکن در localStorage
        localStorage.setItem('token', token);

        try {
          const decoded: any = jwtDecode(token);
          const role = decoded.role || res.result.data.role;

          // اگر returnUrl وجود داشت → اولویت با اون
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
          if (returnUrl) {
            this.router.navigateByUrl(returnUrl);
            return;
          }

          // هدایت بر اساس نقش
          switch (role) {
            case 'Admin':
            case 1:
              this.router.navigate(['/dashboard']);
              break;
            case 'Customer':
            case 2:
              this.router.navigate(['/my-orders']);
              break;
            default:
              this.error = 'نقش کاربر ناشناخته است';
              break;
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
