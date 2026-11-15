import { Body, Controller, Delete, Get, HttpException, NotFoundException, Param, Post, Put, ValidationPipe } from '@nestjs/common';
import { ClienteService } from '../services/cliente.service.js';

import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ClientesPostDto } from '../dtos/clientes-post.dto.js';
import { ClientesGetDto } from '../dtos/clientes-get.dto.js';
import { ClientesputDto } from '../dtos/clientes-put-dto.js';
import { error } from 'console';

@ApiTags("Clientes") //anotation to define the tag for this controller in the swagger documentation
@Controller('cliente') //anotation to define the route prefix for this controller
export class ClienteController {

    //método construtor para inicializar a classe
    constructor(private readonly clientesService: ClienteService) { }

    @ApiOperation({ summary: "Adicionar um cliente", description: "Adiciona um novo cliente ao sistema" }) //anotation to define the summary for this method in the swagger documentation
    @Post()
    async post(@Body(new ValidationPipe()) dto: ClientesPostDto): Promise<ClientesGetDto> {
        try{
            return this.clientesService.add(dto);
        }catch(error){
            if(error instanceof Error)
                throw new HttpException(error.message, 400);
            else{
                throw new HttpException("Erro desconhecido!", 500)
            }
        }
    }

    @ApiOperation({
        summary: 'Serviço para edição de cliente.',
        description: 'Atualiza os dados de cliente na base de dados'
    })
    @Put()
    async put(@Body(new ValidationPipe()) dto: ClientesputDto) : Promise<ClientesGetDto> {
        try{
            return await this.clientesService.put(dto);
        }catch(error){
            if(error instanceof NotFoundException)
                throw new HttpException(error.message, 404)
            else if(error instanceof Error)
                throw new HttpException(error.message, 400)
            else{
                throw new HttpException("Erro desconhecido!", 500)
            }
        }
    }

    @Delete(":id")
    async delete (@Param("id") id: number) : Promise<ClientesGetDto>{
        try{
            return await this.clientesService.remove(id);
        }catch(error){
            if(error instanceof NotFoundException)
                throw new HttpException(error.message,404)
            else if(error instanceof Error){
                throw new HttpException(error.message, 400)
            }else{
                throw new HttpException("Erro desconhecido!", 500)
            }
        }
    }

    @ApiOperation({ summary: "Listar clientes", description: "Lista todos os clientes cadastrados no sistema" }) //anotation to define the summary for this method in the swagger documentation
    @Get()//anotation to define the route for this method to handle GET requests
    getAll(): Promise<ClientesGetDto[]> {
        try{
            return this.clientesService.findAll();
        }catch(error){
            if(error instanceof NotFoundException){
                throw new HttpException(error.message,404)
            }else if(error instanceof Error){
                throw new HttpException(error.message, 400)
            }else{
                throw new HttpException("Erro desconhecido!", 500)
            }
            
        }
    }

    @Get(":id")
    async getById(@Param("id") id: number) : Promise<ClientesGetDto>{
        try{
            return await this.clientesService.findById(id);
        }catch(error){
            if(error instanceof NotFoundException){
                throw new HttpException(error.message,404)
            }else if(error instanceof Error){
                throw new HttpException(error.message, 400)
            }else{
                throw new HttpException("Erro desconhecido!", 500)
            }
        }
    }
}
