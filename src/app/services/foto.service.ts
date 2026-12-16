import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UsuarioService } from './usuario.service';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FotoService {
  constructor(private http: HttpClient, private usuarioSrv: UsuarioService) {}

  async cargar(ruta: string): Promise<string> {
    if (!ruta || !/^\/upload\/[0-9]+\.jpe?g$/i.test(ruta)) {
      throw new Error('Ruta de foto no valida');
    }
    await this.usuarioSrv.cargarToken();
    if (!this.usuarioSrv.token) throw new Error('Sin sesion');
    const headers = new HttpHeaders({ 'x-token': this.usuarioSrv.token });
    const blob = await this.http.get(environment.url + ruta, { headers, responseType: 'blob' }).toPromise();
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }
}
