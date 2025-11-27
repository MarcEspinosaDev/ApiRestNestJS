import { IsDate, IsNumber, IsInt, IsNotEmpty } from 'class-validator';

export class FacturaDTO {
  @IsDate()
  @IsNotEmpty()
  fecha: Date;

  @IsNumber()
  @IsNotEmpty()
  total: number;

  @IsInt()
  @IsNotEmpty()
  cliente_id: number;

  @IsInt()
  servicio_id?: number;

  @IsInt()
  producto_id?: number;
}