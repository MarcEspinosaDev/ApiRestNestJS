import { Factura } from "src/factura/entities/factura.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Cliente {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    apellidos: string;

    @Column()
    edad: number;

    @Column()
    mail: string;

    @Column()
    telefono: string;

    @Column()
    descripcion: string;

    @OneToMany(() => Factura, factura => factura.cliente)
    factura: Factura[];
}
