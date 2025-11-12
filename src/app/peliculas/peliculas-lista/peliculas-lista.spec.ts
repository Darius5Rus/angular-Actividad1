import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeliculasLista } from './peliculas-lista';

describe('PeliculasLista', () => {
  let component: PeliculasLista;
  let fixture: ComponentFixture<PeliculasLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeliculasLista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeliculasLista);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
