import { Routes } from '@angular/router';
import { Login } from './ui/pages/login/login';
import { Dashboard } from './ui/pages/dashboard/dashboard';
import { AppointmentsList } from './ui/pages/appointments-list/appointments-list';
import { PatientForm } from './ui/pages/patient-form/patient-form';
import { PatientsList } from './ui/pages/patients-list/patients-list';
import { AuthLayout } from './ui/layouts/auth-layout/auth-layout';
import { MainLayout } from './ui/layouts/main-layout/main-layout';
import { AuthGuard, LoginGuard } from './data/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: AuthLayout,
    canActivate: [LoginGuard],
    children: [{ path: '', component: Login }],
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'citas', component: AppointmentsList },
      { path: 'pacientes', component: PatientsList },
      { path: 'paciente', component: PatientForm },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
