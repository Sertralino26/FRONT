import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerRespuestas } from './ver-respuestas';

describe('VerRespuestas', () => {
  let component: VerRespuestas;
  let fixture: ComponentFixture<VerRespuestas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerRespuestas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerRespuestas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
