import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  //Habilita o middleware de CORS para aceitar requisições de qualquer origem
  app.enableCors({
    origin: '*',
    methods: 'GET, POST, PUT, DELETE, PATCH'
  })

  //Modificação para redirecionar a página do Swagger a partir do raiz do projeto
  app.use((req : any, res : any, next : any) => {
    if (req.url === '/') {
      res.redirect('/swagger')
    } else {
      next();
    }
  })

  

  //configuração do swagger para documentação da API
  const config = new DocumentBuilder()
    .setTitle("Clientes API - NestJS")
    .setDescription("API para gerenciamento de clientes - Apreendendo NodeJS com Nest")
    .setVersion("1.0")
    .build();

    //gerar a documentação da API com base na configuração do swagger
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("swagger", app, document);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
