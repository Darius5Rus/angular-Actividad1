import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PeliculasService } from '../../core/peliculas';
@Component({
  selector: 'app-peliculas-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './peliculas-lista.html',
  styleUrls: ['./peliculas-lista.css']
})
export class PeliculasLista {
    constructor(private peliculasService: PeliculasService) {}

      get peliculasSignal() {
        return this.peliculasService.peliculasSignal;
      }
}

