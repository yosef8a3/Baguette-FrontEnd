import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

import { CustomersListComponent } from './pages/customers-list/customers-list.component';
import { CustomerDetailsComponent } from './pages/customer-details/customer-details.component';
import { AddCustomerComponent } from './pages/add-customer/add-customer.component';

import { InventoryListComponent } from './pages/inventory-list/inventory-list.component';
import { AddInventoryComponent } from './pages/add-inventory/add-inventory.component';

import { ProductsListComponent } from './pages/products-list/products-list.component';
import { AddProductComponent } from './pages/add-product/add-product.component';
import { RecipesComponent } from './pages/recipes/recipes.component';

import { OrdersListComponent } from './pages/orders-list/orders-list.component';
import { MyOrdersComponent } from './pages/my-orders/my-orders.component';
import { AddOrderComponent } from './pages/add-order/add-order.component';

import { SalesReportComponent } from './pages/sales-report/sales-report.component';
import { CustomerReportComponent } from './pages/customer-report/customer-report.component';
import { InventoryReportComponent } from './pages/inventory-report/inventory-report.component';

import { InventoryAlertsComponent } from './pages/inventory-alerts/inventory-alerts.component';
import { CustomerAlertsComponent } from './pages/customer-alerts/customer-alerts.component';

import { AuditLogsComponent } from './pages/audit-logs/audit-logs.component';

import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AuthGuard } from './core/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },

      // Customers
      { path: 'customers', component: CustomersListComponent },
      { path: 'customers/add', component: AddCustomerComponent },
      { path: 'customers/:id', component: CustomerDetailsComponent },

      // Inventory
      { path: 'inventory', component: InventoryListComponent },
      { path: 'inventory/add', component: AddInventoryComponent },

      // Products & Recipes
      { path: 'products', component: ProductsListComponent },
      { path: 'products/add', component: AddProductComponent },
      { path: 'recipes', component: RecipesComponent },

      // Orders
      { path: 'orders', component: OrdersListComponent },
      { path: 'my-orders', component: MyOrdersComponent },
      { path: 'orders/add', component: AddOrderComponent },

      // Reports
      { path: 'reports/sales', component: SalesReportComponent },
      { path: 'reports/customers', component: CustomerReportComponent },
      { path: 'reports/inventory', component: InventoryReportComponent },

      // Notifications
      { path: 'notifications/inventory', component: InventoryAlertsComponent },
      { path: 'notifications/customers', component: CustomerAlertsComponent },

      // Audit Logs
      { path: 'audit-logs', component: AuditLogsComponent },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
