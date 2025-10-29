import { Component } from '@angular/core';
import { CuestionarioService } from '../service/cuestionario-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cuestionario',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './cuestionario.html',
  styleUrl: './cuestionario.css',
})
export class Cuestionario {
  preguntas: any[] = [];
  grupos: any[] = [];
  respuestas: { [idPregunta: number]: number } = {};
  email: string = '';

  constructor(private cuestionarioService: CuestionarioService) {}

    ngOnInit(): void {
      this.cuestionarioService.obtenerCuestionario().subscribe({
        next: (data) => {
          this.preguntas = data.preguntas;
          this.grupos = data.grupos;
          console.log('Preguntas:', this.preguntas);
          console.log('Grupos:', this.grupos);
        },
        error: (err) => console.error('Error al obtener cuestionario:', err)
      });
    }

    onSeleccionar(preguntaId: number, idOpcion: number): void {
      this.respuestas[preguntaId] = idOpcion;
    }

    onEnviar(): void {
      const respuestasArray = Object.entries(this.respuestas).map(
        ([id_pregunta, id_opcion]) => ({
          id_pregunta: Number(id_pregunta),
          id_opcion: Number(id_opcion)
        })
      );

      // Validación rápida antes de enviar
      if (!this.email || respuestasArray.length === 0) {
        alert('Por favor, ingresa tu correo y responde todas las preguntas.');
        return;
      }

      const payload = {
        email: this.email,
        respuestas: respuestasArray
      };

      console.log('📤 Enviando:', payload);

      this.cuestionarioService.enviarRespuestas(payload).subscribe({
        next: (res) => {
          alert(`✅ Respuestas guardadas. Tu código es: ${res.usuario.codigo}`);
          this.email = '';
          this.respuestas = {};
        },
        error: (err) => {
          console.error('❌ Error al enviar respuestas:', err);
          alert('Ocurrió un error al enviar las respuestas.');
        }
      });
    }
}
