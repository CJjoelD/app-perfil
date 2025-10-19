import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';
import { HomePage } from './home/home.page';
import { PerfilPage } from './perfil/perfil.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'perfil',
    loadComponent: () => import('./perfil/perfil.page').then(m => m.PerfilPage),
  },
];
