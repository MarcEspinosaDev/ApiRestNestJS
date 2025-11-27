import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { FacturaDTO } from './dto/factura.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Factura } from './entities/factura.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FacturaService {
  constructor(@InjectRepository(Factura) private readonly Repo: Repository<Factura>,){}

  findAll(): Promise<Factura[]> {
    return this.Repo.find({relations:['cliente','servicio','producto']});
  }

  async findOne(id: number){
    const facturaFound = await this.Repo.findOne({where: {id}, relations:['cliente','servicio','producto']});
    if (!facturaFound) {
      return new HttpException('Faactura no encontrado', HttpStatus.NOT_FOUND);
    }
    return facturaFound;
  }

  async create(DTO: FacturaDTO) {
    const cliente = this.Repo.create(DTO);
    return this.Repo.save(cliente);
  }

  async update(id: number, DTO: FacturaDTO) {
    const facturaFound = await this.Repo.findOne({ where: { id} });
    if (!facturaFound) {
      return new HttpException('Factura no encontrado', HttpStatus.NOT_FOUND);
    }
    const factura = Object.assign(facturaFound, DTO);
    return this.Repo.save(factura);
  }

  async delete(id: number) {
    const facturaFound = await this.Repo.delete(id);
    if (!facturaFound) {
      return new HttpException('Factura no encontrado', HttpStatus.NOT_FOUND);
    }
    return facturaFound;
  }
}
