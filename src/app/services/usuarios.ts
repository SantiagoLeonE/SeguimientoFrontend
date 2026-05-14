import { Injectable } from '@angular/core';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
}

@Injectable({
  providedIn: 'root',
})

export class UsuariosService {

  private usuarios: Usuario[] = [
    { id: 1, nombre: 'Juan', email: 'juan@email.com', rol: 'Admin'},
    { id: 2, nombre: 'Laura', email: 'laura@email.com', rol: 'User'},
    { id: 3, nombre: 'Isabella', email: 'isabella@email.com', rol: 'User'}
  ];

  obtenerUsuarios(): Usuario[] {
    return this.usuarios;
  }
}