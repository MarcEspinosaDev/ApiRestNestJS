import { Module } from '@nestjs/common';
import { ClienteModule } from './cliente/cliente.module';
import { ServicioModule } from './servicio/servicio.module';
import { ProductoModule } from './producto/producto.module';
import { FacturaModule } from './factura/factura.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mariadb',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'dbmecompany',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    ClienteModule, 
    ServicioModule, 
    ProductoModule, 
    FacturaModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
