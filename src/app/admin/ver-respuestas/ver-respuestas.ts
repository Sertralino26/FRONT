import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CuestionarioService } from '../../service/cuestionario-service';

@Component({
  selector: 'app-ver-respuestas',
  imports: [CommonModule, FormsModule],
  templateUrl: './ver-respuestas.html',
  styleUrl: './ver-respuestas.css',
})
export class VerRespuestas {
  usuarios: string[] = [];
  emailSeleccionado: string = '';
  respuestas: any[] = [];

  constructor(private CuestionarioService: CuestionarioService) {}

  ngOnInit() {
    this.CuestionarioService.listarUsuarios().subscribe({
      next: (data) => this.usuarios = data.map(u => typeof u === 'string' ? u : ''),
      error: (err) => console.error('Error al cargar usuarios', err)
    });
  }
  onSeleccionarEmail(email: string) {
    this.emailSeleccionado = email;
    if (!email) {
      this.respuestas = [];
      return;
    }

    this.CuestionarioService.obtenerRespuestas(email).subscribe({
      next: (data) => this.respuestas = data,
      error: (err) => {
        console.error('Error al obtener respuestas', err);
        this.respuestas = [];
      }
    });
  }
}
