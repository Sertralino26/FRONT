import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearPreguntas } from './crear-preguntas';

describe('CrearPreguntas', () => {
  let component: CrearPreguntas;
  let fixture: ComponentFixture<CrearPreguntas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearPreguntas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrearPreguntas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
