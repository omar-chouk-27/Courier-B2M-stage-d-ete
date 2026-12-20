import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] },
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard.component')
          .then(m => m.AdminDashboardComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./features/admin/user-management/user-management.component')
          .then(m => m.UserManagementComponent)
      },
      {
        path: 'create-user',
        loadComponent: () => import('./features/admin/create-user/create-user.component')
          .then(m => m.CreateUserComponent)
      }
    ]
  },
  {
    path: 'worker',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['WORKER', 'ADMIN'] },
    children: [
      {
        path: '',
        loadComponent: () => import('./features/worker/worker-dashboard/worker-dashboard.component')
          .then(m => m.WorkerDashboardComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/orders/order-detail/order-detail.component')
          .then(m => m.OrderDetailComponent)
      },
      {
        path: 'create-order',
        loadComponent: () => import('./features/orders/create-order/create-order.component')
          .then(m => m.CreateOrderComponent)
      },
      {
        path: 'kanban',
        loadComponent: () => import('./features/orders/kanban-board/kanban-board.component')
          .then(m => m.KanbanBoardComponent)
      }
    ]
  },
  {
    path: 'courier',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['COURIER', 'ADMIN'] },
    children: [
      {
        path: '',
        loadComponent: () => import('./features/courier/courier-dashboard/courier-dashboard.component')
          .then(m => m.CourierDashboardComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
