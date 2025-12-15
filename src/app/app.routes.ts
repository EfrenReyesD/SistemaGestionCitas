import { Routes } from '@angular/router';
import { Login } from './ui/pages/login/login';
import { Dashboard } from './ui/pages/dashboard/dashboard';
import { AppointmentsList } from './ui/pages/appointments-list/appointments-list';
import { PatientForm } from './ui/pages/patient-form/patient-form';
import { AuthLayout } from './ui/layouts/auth-layout/auth-layout';
import { MainLayout } from './ui/layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: 'login',
    component: AuthLayout,
    children: [{ path: '', component: Login }],
  },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'citas', component: AppointmentsList },
      { path: 'paciente', component: PatientForm },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
