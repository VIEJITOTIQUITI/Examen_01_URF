import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { VuelosService } from './vuelos.service';
import { Vuelo } from './models/vuelos';
import { CreateVuelo } from './dto/create-vuelos.dto';

@Controller('Vuelos')
export class VuelosController {

  constructor(private readonly service: VuelosService) {}

  // GET /vuelos
  @Get()
  obtener() {
    return this.service.obtener();
  }

  // GET /vuelos/1
  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.service.buscarPorId(Number(id));
  }

  // POST /vuelos
  @Post()
  crear(@Body() dto: CreateVuelo) {
    return this.service.crear(dto);
  }

  // PUT /vuelos/1
  @Put(':id')
  actualizar(@Param('id') id: string, @Body() dto: CreateVuelo) {
    return this.service.actualizar(Number(id), dto);
  }

  // DELETE /vuelos/1
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.service.eliminar(Number(id));
  }
}