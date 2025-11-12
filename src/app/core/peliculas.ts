import { Injectable, signal } from '@angular/core';

export interface Pelicula {
  id: number;
  titulo: string;
  genero: string;
  anio: number;
  descripcion: string;
}

@Injectable({
  providedIn: 'root',
})
export class PeliculasService {
  private peliculas = signal<Pelicula[]>([
    { id: 1, titulo: 'Diamantes en bruto', genero: 'Sci-Fi', anio: 2012, descripcion: 'Un diamante en bruto.' },
    { id: 2, titulo: 'Como entrenar a tu dragon', genero: 'Acción', anio: 2025, descripcion: 'Un dragon y un jinete' },
    { id: 3, titulo: 'Interstellar', genero: 'Sci-Fi', anio: 2014, descripcion: 'Exploradores viajan a través de un agujero de gusano.' }
  ]);

  peliculasSignal = this.peliculas;

  getById(id: number) {
    return this.peliculas().find(p => p.id === id);
  }

  add(pelicula: Pelicula) {
    this.peliculas.update(lista => [...lista, pelicula]);
  }
}
