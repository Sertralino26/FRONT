import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class CuestionarioService {

  private baseUrl = 'https://nodebackend-0xtw.onrender.com/api';
  
  constructor(private http:HttpClient){}

  obtenerCuestionario():Observable<any>{
    return this.http.get(`${this.baseUrl}/cuestionario`)
  }
  enviarRespuestas(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/respuestas`, data);
  }
  listarUsuarios(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/usuarios`);
  }

  obtenerRespuestas(email: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/respuestas/${email}`);
  }
  obtenerPreguntasConGrupo(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/preguntas-con-opciones`);
  }

  editarPregunta(id: number, texto: string, id_grupo: number, opciones: any[]): Observable<any> {
    return this.http.put(`${this.baseUrl}/preguntas/${id}`, { texto, id_grupo, opciones });
  }

  obtenerGrupos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-grupos`);
  }

  crearPregunta(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/crear-pregunta`, payload);
  }
}
