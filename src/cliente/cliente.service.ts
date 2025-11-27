import { Injectable, HttpStatus, HttpException } from '@nestjs/common';
import { ClienteDto } from './dto/cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';

@Injectable()
export class ClienteService {

  constructor(@InjectRepository(Cliente) private readonly Repo: Repository<Cliente>,){}

  findAll(): Promise<Cliente[]> {
    return this.Repo.find({
      relations: ['factura'],
    });
  }

  async findById(id: number){
    const userFound = await this.Repo.findOne({where: {id}});
    if(!userFound){
      return new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }
    return userFound;
  }

  async findByNombre(nombre: string){
    const userFound = await this.Repo.findOne({where: {nombre}});
    if(!userFound){
      return new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }
  }

  async create(DTO: ClienteDto) {
    const userFound = await this.Repo.findOne({where: {nombre: DTO.nombre}});
    if(userFound){
      return new HttpException('Usuario ya existe', HttpStatus.BAD_REQUEST);
    }
    const cliente = this.Repo.create(DTO);
    return this.Repo.save(cliente);
  }

  async update(id: number, DTO: ClienteDto) {
    const userFound = await this.Repo.findOne({where: {nombre: DTO.nombre}});
    if(!userFound){
      return new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }
    const cliente = Object.assign(userFound, DTO);
    return this.Repo.save(cliente);
  }

  async delete(id:number){
    const userFound = await this.Repo.delete(id);
    if(!userFound){
      return new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
    }
    return userFound;
  }
}
