
import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { AuthService } from './services/auth.service';

const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isAuthenticated()) {
    return true;
  }
  return router.parseUrl('/login');
};

export const APP_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(c => c.LoginComponent)
  },
  {
    path: '',
    loadComponent: () => import('./components/layout/layout.component').then(c => c.LayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { 
        path: 'dashboard', 
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(c => c.DashboardComponent) 
      },
      { 
        path: 'trucks', 
        loadComponent: () => import('./pages/trucks/trucks.component').then(c => c.TrucksComponent) 
      },
      { 
        path: 'collection-points', 
        loadComponent: () => import('./pages/collection-points/collection-points.component').then(c => c.CollectionPointsComponent) 
      },
      { 
        path: 'route-planner', 
        loadComponent: () => import('./pages/route-planner/route-planner.component').then(c => c.RoutePlannerComponent) 
      },
      { 
        path: 'schedule', 
        loadComponent: () => import('./pages/schedule/schedule.component').then(c => c.ScheduleComponent) 
      },
    ]
  },
  { path: '**', redirectTo: '' }
];
