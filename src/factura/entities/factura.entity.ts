import { Cliente } from "src/cliente/entities/cliente.entity";
import { Producto } from "src/producto/entities/producto.entity";
import { Servicio } from "src/servicio/entities/servicio.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from "typeorm";

@Entity()
export class Factura {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({type: 'datetime', default: () => 'CURRENT_TIMESTAMP'})
    fecha: Date;
  
    @Column()
    total: number;
  
    @ManyToOne(() => Cliente, cliente => cliente.factura)
    @JoinColumn({ name: 'cliente_id' })
    cliente: Cliente;
  
    @ManyToOne(() => Servicio, servicio => servicio.factura, { nullable: true })
    @JoinColumn({ name: 'servicio_id' })
    servicio: Servicio;
  
    @ManyToOne(() => Producto, producto => producto.factura, { nullable: true })
    @JoinColumn({ name: 'producto_id' })
    producto: Producto;
}
