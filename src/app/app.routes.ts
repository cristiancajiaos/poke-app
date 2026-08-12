import { Routes } from '@angular/router';

export const routes: Routes = [{
  path: 'pokemon',
  loadChildren: () => import('./pages/pokemon/pokemon.routes')
}, {
  path: 'home',
  loadChildren: () => import('./pages/home/home.routes')
}, {
  path: '',
  redirectTo: 'home',
  pathMatch: 'full'
}];
