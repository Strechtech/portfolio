import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/Hero/Hero').then(m => m.Hero),
  },
  {
    path: 'skills',
    loadComponent: () => import('./pages/Skills/Skills').then(m => m.Skills),
  },
  {
    path: 'proyectos',
    loadComponent: () => import('./pages/Proyectos/Proyectos').then(m => m.Proyectos),
  },
  {
    path: 'certificaciones',
    loadComponent: () => import('./pages/Certificaciones/Certificaciones').then(m => m.Certificaciones),
  },
  {
    path: '**',
    redirectTo: '/',
  },
];