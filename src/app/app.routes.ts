import { Routes } from '@angular/router';
import { ProdutosLista } from './produtos-lista/produtos-lista';
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe';

export const routes: Routes = [
  { path: '', component: ProdutosLista },
  { path: 'produtos/:id', component: ProdutoDetalhe }
];