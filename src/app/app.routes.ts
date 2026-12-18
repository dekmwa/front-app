import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { AdminPage } from './components/admin-page/admin-page';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },

    {
        path: 'admin', component: AdminPage,
        canActivate: [authGuard, roleGuard(['ROLE_ADMIN'])]
    },

    { path: '**', redirectTo: 'login' }
];
