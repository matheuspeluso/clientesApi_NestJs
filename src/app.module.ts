import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ClientesModule } from './clientes/clientes.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'clientes-api-pj1',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres', //tipo do banco de dados (drive)
      host: 'localhost', //servidor do banco de dados
      port: 5432, //porta do servidor
      username: 'loguin_sistema', //usuário administrador
      password: 'password_sistema', // senha do postgres
      database: 'bd_clientesapi', //nome do banco de dados
      autoLoadEntities: true, //carregar as entidades do projeto
      synchronize: true, //atualiza o banco automaticamente
      logging: true //exibir o log do banco de dados
    }),
    ClientesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
