import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeliculaDetalle } from './pelicula-detalle';

describe('PeliculaDetalle', () => {
  let component: PeliculaDetalle;
  let fixture: ComponentFixture<PeliculaDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeliculaDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeliculaDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
