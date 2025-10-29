import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CuestionarioService } from '../../service/cuestionario-service';

@Component({
  selector: 'app-crear-preguntas',
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-preguntas.html',
  styleUrl: './crear-preguntas.css',
})
export class CrearPreguntas {
  textoPregunta: string = '';
  grupos: any[] = [];
  grupoSeleccionado: number | null = null;

  constructor(private cuestionarioService: CuestionarioService) {}

  ngOnInit() {
    this.cargarGrupos();
  }

  cargarGrupos() {
    this.cuestionarioService.obtenerGrupos().subscribe({
      next: (data) => this.grupos = data,
      error: (err) => console.error('Error al cargar grupos', err),
    });
  }

  crearPregunta() {
    if (!this.textoPregunta.trim() || !this.grupoSeleccionado) {
      alert('Por favor completa el texto de la pregunta y selecciona un tipo.');
      return;
    }

    const payload = {
      texto: this.textoPregunta,
      id_grupo: this.grupoSeleccionado
    };

    this.cuestionarioService.crearPregunta(payload).subscribe({
      next: () => {
        alert('✅ Pregunta creada correctamente');
        this.textoPregunta = '';
        this.grupoSeleccionado = null;
      },
      error: (err) => console.error('Error al crear pregunta', err),
    });
  }
}
