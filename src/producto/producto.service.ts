import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ProductoDTO } from './dto/producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductoService {
  constructor(@InjectRepository(Producto) private readonly Repo: Repository<Producto>,){}

  findAll(): Promise<Producto[]> {
    return this.Repo.find({
      relations: ['factura'],
    });
  }

  async findOne(id: number){
    const facturaFound = await this.Repo.findOne({where: {id}});
    if(!facturaFound){
      return new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }
    return facturaFound;
  }

  async create(DTO: ProductoDTO) {
    const cliente = this.Repo.create(DTO);
    return this.Repo.save(cliente);
  }

  async update(id: number, DTO: ProductoDTO) {
    const facturaFound = await this.Repo.findOne({where: {id}});
    if(!facturaFound){
      return new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }
    const factura = Object.assign(facturaFound, DTO);
    return this.Repo.save(factura);
  }

  async delete(id:number){
    const facturaFound = await this.Repo.delete(id);
    if(!facturaFound){
      return new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }
    return facturaFound;
  }
}
