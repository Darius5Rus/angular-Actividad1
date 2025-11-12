import { Routes } from '@angular/router';
import { PeliculasLista } from './peliculas/peliculas-lista/peliculas-lista';
import { PeliculaDetalle } from './peliculas/pelicula-detalle/pelicula-detalle';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', redirectTo: 'peliculas', pathMatch: 'full' },
  { path: 'peliculas', component: PeliculasLista },
  { path: 'peliculas/:id', component: PeliculaDetalle },
  { path: 'about', component: About }
];
