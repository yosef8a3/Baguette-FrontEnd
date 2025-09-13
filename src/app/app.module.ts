import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Pages
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

// Customers
import { CustomersListComponent } from './pages/customers-list/customers-list.component';
import { CustomerDetailsComponent } from './pages/customer-details/customer-details.component';
import { AddCustomerComponent } from './pages/add-customer/add-customer.component';

// Inventory
import { InventoryListComponent } from './pages/inventory-list/inventory-list.component';
import { AddInventoryComponent } from './pages/add-inventory/add-inventory.component';

// Products & Recipes
import { ProductsListComponent } from './pages/products-list/products-list.component';
import { AddProductComponent } from './pages/add-product/add-product.component';
import { RecipesComponent } from './pages/recipes/recipes.component';

// Orders
import { OrdersListComponent } from './pages/orders-list/orders-list.component';
import { MyOrdersComponent } from './pages/my-orders/my-orders.component';
import { AddOrderComponent } from './pages/add-order/add-order.component';

// Reports
import { SalesReportComponent } from './pages/sales-report/sales-report.component';
import { CustomerReportComponent } from './pages/customer-report/customer-report.component';
import { InventoryReportComponent } from './pages/inventory-report/inventory-report.component';

// Notifications
import { InventoryAlertsComponent } from './pages/inventory-alerts/inventory-alerts.component';
import { CustomerAlertsComponent } from './pages/customer-alerts/customer-alerts.component';

// Audit Logs
import { AuditLogsComponent } from './pages/audit-logs/audit-logs.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

import { AuthInterceptor } from './core/auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    CustomersListComponent,
    CustomerDetailsComponent,
    AddCustomerComponent,
    InventoryListComponent,
    AddInventoryComponent,
    ProductsListComponent,
    AddProductComponent,
    RecipesComponent,
    OrdersListComponent,
    MyOrdersComponent,
    AddOrderComponent,
    SalesReportComponent,
    CustomerReportComponent,
    InventoryReportComponent,
    InventoryAlertsComponent,
    CustomerAlertsComponent,
    AuditLogsComponent,
    MainLayoutComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
