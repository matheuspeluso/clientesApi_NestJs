import { Module } from '@nestjs/common';
import { ClienteController } from './controllers/cliente.controller.js';
import { ClienteService } from './services/cliente.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClienteEntity } from '../entities/cliente.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([ClienteEntity])],
  controllers: [ClienteController],
  providers: [ClienteService]
})
export class ClientesModule {}
