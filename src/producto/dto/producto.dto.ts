import { IsString, IsNumber, IsInt, IsNotEmpty } from 'class-validator';

export class ProductoDTO {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @IsNotEmpty()
  precio: number;

  @IsInt()
  @IsNotEmpty()
  cantidad: number;
}