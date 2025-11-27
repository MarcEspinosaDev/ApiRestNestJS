import { Cliente } from "src/cliente/entities/cliente.entity";
import { Factura } from "src/factura/entities/factura.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Servicio {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    precio: number;

    @Column()
    descripcion: string;

    @OneToMany(() => Factura, factura => factura.servicio, { nullable: true })
    factura: Factura[];
}
