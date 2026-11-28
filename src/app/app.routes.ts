import { Routes } from '@angular/router';
import { HomePage } from './module/home/page/home-page';
import { LoginPage } from './module/login/page/login-page';
import { RegisterPage } from './module/register/page/register-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    component: LoginPage,
    path: 'login',
    title: 'Login',
  },
  {
    component: RegisterPage,
    path: 'register',
    title: 'Registro',
  },
  {
    component: HomePage,
    path: 'home',
    title: 'Inicio — TodoWeb',
  },
];
