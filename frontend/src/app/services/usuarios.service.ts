import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class UsuariosService {

  private apiUrl = `${environment.apiUrl}/usuarios`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  getAll(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }

  getOne(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  agregar(datos: any): Observable<any> {
    return this.http.post(this.apiUrl, datos, { headers: this.getHeaders() });
  }

actualizar(id: number, usuario: any): Observable<any> {
  const urlFinal = `${this.apiUrl}/${id}`;
  console.log('Intentando editar en:', urlFinal); // Esto saldrá en tu pestaña "Console" de Opera
  return this.http.put(urlFinal, usuario, { headers: this.getHeaders() });
}
}

