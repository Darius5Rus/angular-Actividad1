import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PeliculasService } from '../../core/peliculas';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-pelicula-detalle',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './pelicula-detalle.html',
  styleUrls: ['./pelicula-detalle.css']
})
export class PeliculaDetalle {
  private route = inject(ActivatedRoute);
  private peliculasService = inject(PeliculasService);

  pelicula = this.peliculasService.getById(Number(this.route.snapshot.paramMap.get('id')));
}

