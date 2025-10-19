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
    path: 'producto',
    loadComponent: () => import('./pages/producto/producto.page').then((m) => m.ProductoPage),
  },
  {
    path: 'categorias',
    loadComponent: () => import('./pages/categorias/categorias.page').then((m) => m.CategoriasPage),
  },
  {
    path: 'agregarproducto', 
    loadComponent: () => import('./pages/agregarproducto/agregarproducto.page').then((m) => m.AgregarproductoPage),
  },
  {
    path: 'agregarcategoria', 
    loadComponent: () => import('./pages/agregarcategoria/agregarcategoria.page').then((m) => m.AgregarcategoriaPage),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage),
  },
];