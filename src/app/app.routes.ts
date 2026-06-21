import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    // ADICIONADO O /:id PARA RECEBER O ÍNDICE DA CAMPANHA
    path: 'detalhes-campanha/:id',
    loadComponent: () => import('./tab1/detalhes-campanha/detalhes-campanha.page').then( m => m.DetalhesCampanhaPage)
  },
  {
    path: 'editar-responsavel',
    loadComponent: () => import('./tab1/editar-responsavel/editar-responsavel.page').then( m => m.EditarResponsavelPage)
  },
];