import { Component } from '@angular/core';
import { CuestionarioService } from '../../service/cuestionario-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-preguntas',
  imports: [CommonModule,FormsModule],
  templateUrl: './preguntas.html',
  styleUrl: './preguntas.css',
})
export class Preguntas {
  preguntas: any[] = [];
  mostrarModal: boolean = false;
  preguntaSeleccionada: any = null;
  nuevaOpcion: string = '';
  grupos: any[] = [];

  constructor(private CuestionarioService: CuestionarioService) {}
  ngOnInit() {
    this.cargarPreguntas();
    this.cargarGrupos();
  }

  cargarPreguntas() {
    this.CuestionarioService.obtenerPreguntasConGrupo().subscribe({
      next: (data) => this.preguntas = data,
      error: (err) => console.error('Error al cargar preguntas', err),
    });
  }
  editarPregunta(pregunta: any) {
    this.preguntaSeleccionada = { ...pregunta }; // clonar para no modificar directo
    this.mostrarModal = true;
    this.nuevaOpcion = '';
  }

  cargarGrupos() {
    this.CuestionarioService.obtenerGrupos().subscribe({
      next: (data) => this.grupos = data,
      error: (err) => console.error('Error al cargar grupos', err),
    });
  }

  eliminarOpcion(index: number) {
    this.preguntaSeleccionada.opciones.splice(index, 1);
  }

  guardarPregunta() {
  const { id, texto, id_grupo, opciones } = this.preguntaSeleccionada;
    this.CuestionarioService.editarPregunta(id, texto, id_grupo, opciones).subscribe({
      next: () => {
        this.cargarPreguntas();
        this.mostrarModal = false;
        this.preguntaSeleccionada = null;
      },
      error: (err) => console.error('Error al guardar pregunta', err),
    });
  }

  cancelarEdicion() {
    this.mostrarModal = false;
    this.preguntaSeleccionada = null;
  }
}
