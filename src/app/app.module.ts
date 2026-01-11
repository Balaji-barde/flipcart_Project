import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductsDashboardComponent } from './shared/components/products-dashboard/products-dashboard.component';
import { UsersDashboardComponent } from './shared/components/users-dashboard/users-dashboard.component';
import { HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { HomeDashboardComponent } from './shared/components/home-dashboard/home-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductsDashboardComponent,
    UsersDashboardComponent,
    NavbarComponent,
    HomeDashboardComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
