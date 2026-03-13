import { IsString, IsNumber } from 'class-validator';

export class CreateVuelo {
    @IsString()
    origen: string;
    @IsString()
    destino: string;
    @IsString()
    fecha: string;
    @IsNumber()
    duracion: number;
}