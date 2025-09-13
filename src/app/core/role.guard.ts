import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { AuthService } from './auth.service';

type Role = 'Admin' | 'Customer' | number;

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const allowed: Role[] = route.data['roles'] ?? [];
    const role = this.auth.getRole();

    // پشتیبانی از نقش عددی/رشته‌ای
    const ok = allowed.includes(role as Role) ||
               (role === 1 && allowed.includes('Admin' as Role)) ||
               (role === 2 && allowed.includes('Customer' as Role));

    if (ok) return true;
    return this.router.createUrlTree(['/login']);
  }
}
