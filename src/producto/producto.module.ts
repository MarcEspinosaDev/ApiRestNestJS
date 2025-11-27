import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductoService } from './producto.service';
import { ProductoController } from './producto.controller';
import { Producto } from './entities/producto.entity';
import { FacturaModule } from 'src/factura/factura.module';

@Module({
  imports: [TypeOrmModule.forFeature([Producto]),
    FacturaModule
  ],
  controllers: [ProductoController],
  providers: [ProductoService]
})
export class ProductoModule {}
