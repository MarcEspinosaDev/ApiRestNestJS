import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClienteService } from './cliente.service';
import { ClienteController } from './cliente.controller';
import { Cliente } from './entities/cliente.entity';
import { FacturaModule } from 'src/factura/factura.module';

@Module({
  imports: [TypeOrmModule.forFeature([Cliente]),
    FacturaModule
  ],
  controllers: [ClienteController],
  providers: [ClienteService],
})
export class ClienteModule {}
