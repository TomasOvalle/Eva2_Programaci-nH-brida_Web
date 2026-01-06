import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'cita-aleatoria',
    loadComponent: () => import('./cita-aleatoria/cita-aleatoria.page').then( m => m.CitaAleatoriaPage)
  },
  {
    path: 'gestion-de-citas',
    loadComponent: () => import('./gestion-de-citas/gestion-de-citas.page').then( m => m.GestionDeCitasPage)
  },
  {
    path: 'configuraciones',
    loadComponent: () => import('./configuraciones/configuraciones.page').then( m => m.ConfiguracionesPage)
  },
];
