import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { AdminPage } from './components/admin-page/admin-page';
import { ProfessorPage } from './components/professor-page/professor-page';
import { StudentPage } from './components/student-page/student-page';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },

    {
        path: 'student', component: StudentPage,
        canActivate: [authGuard, roleGuard(['ROLE_STUDENT'])]
    },

    {
        path: 'professor', component: ProfessorPage,
        canActivate: [authGuard, roleGuard(['ROLE_PROFESSOR'])]
    },

    {
        path: 'admin', component: AdminPage,
        canActivate: [authGuard, roleGuard(['ROLE_ADMIN'])]
    },

    { path: '**', redirectTo: 'login' }
];
