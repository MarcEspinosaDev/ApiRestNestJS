import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ServicioDTO } from './dto/servicio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Servicio } from './entities/servicio.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ServicioService {
  constructor(@InjectRepository(Servicio) private readonly Repo: Repository<Servicio>,){}

  findAll(): Promise<Servicio[]> {
    return this.Repo.find({
      relations: ['factura'],
    });
  }

  async findOne(id: number){
    const facturaFound = await this.Repo.findOne({where: {id}});
    if(!facturaFound){
      return new HttpException('Servicio no encontrado', HttpStatus.NOT_FOUND);
    }
    return facturaFound;
  }

  async create(DTO: ServicioDTO) {
    const cliente = this.Repo.create(DTO);
    return this.Repo.save(cliente);
  }

  async update(id: number, DTO: ServicioDTO) {
    const facturaFound = await this.Repo.findOne({where: {id}});
    if(!facturaFound){
      return new HttpException('Servicio no encontrado', HttpStatus.NOT_FOUND);
    }
    const factura = Object.assign(facturaFound, DTO);
    return this.Repo.save(factura);
  }

  async delete(id:number){
    const facturaFound = await this.Repo.delete(id);
    if(!facturaFound){
      return new HttpException('Servicio no encontrado', HttpStatus.NOT_FOUND);
    }
    return facturaFound;
  }
}
