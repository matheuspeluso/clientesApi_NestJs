import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClienteEntity } from '../../entities/cliente.entity.js';
import { Not, Repository } from 'typeorm';
import { ClientesPostDto } from '../dtos/clientes-post.dto.js';
import { ClientesGetDto } from '../dtos/clientes-get.dto.js';
import { ClientesputDto } from '../dtos/clientes-put-dto.js';


@Injectable()
export class ClienteService {

     //método contrutor
     constructor(@InjectRepository(ClienteEntity)
          private clienteRepository: Repository<ClienteEntity>
     ){}

   async add(clienteDto: ClientesPostDto) : Promise<ClientesGetDto>{

     const email = clienteDto.email;
     if(await this.clienteRepository.findOne({where: {email}}))
          throw new Error("O email informado já está cadastrado, tente outro.");
     
     //preparando o objeto para inserir no banco de dados
     const clienteEntity = this.clienteRepository.create({
          nome: clienteDto.nome,
          email: clienteDto.email
     })

     //salvando no banco de dados
     const result = await this.clienteRepository.save(clienteEntity);
     //retornando os dados
      return this.mapToDto(result);
   }

   //método para atualizar um cliente no banco de dados
   async put(dto: ClientesputDto): Promise<ClientesGetDto>{
     
     //verificando se o cliente existe no banco de dados antes de tentar editar
     const id = dto.id;
     if(!await this.clienteRepository.findOne({where: {id}}))
          throw new NotFoundException("Cliente não encontrado. Verifique o ID informado.");

     //verificando se o email já está cadatrado para outro cliente
     const email = dto.email;
     if(await this.clienteRepository.findOne({
          where: {
               email, id: Not(id)
          }
     }))
     throw new Error("O email informado já está cadastrado para outro cliente.");

     //preparando o objeto para inserir no banco de dados
     const cliente = this.clienteRepository.create({
          id: dto.id,
          nome: dto.nome,
          email: dto.email
     })

     //salvando no banco de dados
     const result = await this.clienteRepository.save(cliente);
     //retornando os dados
     return this.mapToDto(result);
     
   }

   async remove(id: number): Promise<ClientesGetDto>{
     //constando o cliente através do ID
     const cliente = await this.clienteRepository.findOne({
          where: {id}
     })

     if(!cliente)
          throw new NotFoundException("Cliente não encontrado. Verifique o ID informado.");

     //ecluindo o cliente
     await this.clienteRepository.delete(cliente);

     //retornando os dados
     return this.mapToDto(cliente);
   }

   async findById(id: number): Promise<ClientesGetDto>{
     //constando o cliente através do ID
     const cliente = await this.clienteRepository.findOne({
          where: {id}
     })

     if(!cliente)
          throw new NotFoundException("Cliente não encontrado. Verifique o ID informado.");

     //retornando os dados
     return this.mapToDto(cliente);
   }
   

   //método para listar os clientes do banco de dados
   async findAll(): Promise<ClientesGetDto[]>{
        //consultando todos os clientes cadastrados no banco
        const lista = await this.clienteRepository.find();

        return lista.map(this.mapToDto);
   }

   //função para transferir os dados de clienteEntity para ClienteDto
   private mapToDto(clienteEntity: ClienteEntity): ClientesGetDto{
     const {id, nome, email} = clienteEntity;
     return {id, nome, email};
   }
}
