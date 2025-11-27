import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServicioService } from './servicio.service';
import { ServicioController } from './servicio.controller';
import { Servicio } from './entities/servicio.entity';
import { FacturaModule } from 'src/factura/factura.module';

@Module({
  imports: [TypeOrmModule.forFeature([Servicio]),
    FacturaModule
  ],
  controllers: [ServicioController],
  providers: [ServicioService]
})
export class ServicioModule {}
