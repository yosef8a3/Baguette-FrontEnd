import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

const TOKEN_KEY = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private router: Router) {}

  setToken(token: string) { localStorage.setItem(TOKEN_KEY, token); }
  getToken(): string | null { return localStorage.getItem(TOKEN_KEY); }
  clearToken() { localStorage.removeItem(TOKEN_KEY); }

  isLoggedIn(): boolean { return !!this.getToken(); }

  getRole(): string | number | null {
    const t = this.getToken();
    if (!t) return null;
    try {
      const decoded: any = jwtDecode(t);
      return decoded.role ?? null;
    } catch {
      return null;
    }
  }

  logout() {
    this.clearToken();
    this.router.navigate(['/login']);
  }
}
