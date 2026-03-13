import { Injectable } from '@nestjs/common';
import { CreateVuelo } from './dto/create-vuelos.dto';
import { Vuelo } from './models/vuelos';

@Injectable()
export class VuelosService {

  private vuelos: Vuelo[] = [];
  private contadorId = 1;

  // GET todos
  obtener(): Vuelo[] {
    return this.vuelos;
  }

  // GET por id
    buscarPorId(id: number): Vuelo | undefined {
    return this.vuelos.find(v => v.id === id);
    }

  // POST
  crear(dto: CreateVuelo): Vuelo {
     console.log('DTO recibido:', dto);
    const nuevo: Vuelo = {
      id: this.contadorId++,
      origen: dto.origen,
      destino: dto.destino,
      fecha: dto.fecha,
      duracion: dto.duracion
    };
    this.vuelos.push(nuevo);
    return nuevo;
    
  }

  // PUT
    actualizar(id: number, dto: CreateVuelo): Vuelo | undefined {
    const index = this.vuelos.findIndex(v => v.id === id);
    if (index !== -1) {
        this.vuelos[index] = {
        id: id,
        origen: dto.origen,
        destino: dto.destino,
        fecha: dto.fecha,
        duracion: dto.duracion
        };
        return this.vuelos[index];
    }
    return undefined;
    }

  // DELETE
  eliminar(id: number): boolean {
    const index = this.vuelos.findIndex(v => v.id === id);
    if (index !== -1) {
      this.vuelos.splice(index, 1);
      return true;
    }
    return false;
  }
}