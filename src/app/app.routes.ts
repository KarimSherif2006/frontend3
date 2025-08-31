import { Routes } from '@angular/router';
import { AdminLogin } from './admin/admin-login';
import { AdminDashboard } from './admin/admin-dashboard';
import { AuthGuard } from './services/auth.guard';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'admin/login', component: AdminLogin },
  { path: 'admin/dashboard', component: AdminDashboard, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];
