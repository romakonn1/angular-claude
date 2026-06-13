import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  {
    path: 'users',
    loadComponent: () =>
      import('./users/components/users-page/users-page.component').then(
        (m) => m.UsersPageComponent,
      ),
  },
];
