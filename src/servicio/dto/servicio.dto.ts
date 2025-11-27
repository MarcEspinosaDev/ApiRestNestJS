import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class ServicioDTO {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @IsNotEmpty()
  precio: number;

  @IsString()
  descripcion: string;
}