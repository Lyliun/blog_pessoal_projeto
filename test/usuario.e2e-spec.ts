import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Server } from 'http';

interface UsuarioResponse {
  id: number;
}

interface LoginResponse {
  token: string;
}

describe('Testes dos módulos Usuario e Auth (e2e)', () => {
  let usuarioId!: number;
  let token!: string;

  let app!: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [__dirname + '/../src/**/entities/*.entity.{ts,js}'],
          synchronize: true,
          dropSchema: true,
        }),
        AppModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('1 - Deve cadastrar um novo usuário', async () => {
    const resposta = await request(app.getHttpServer() as Server)
      .post('/usuario/cadastrar')
      .send({
        nome: 'Murilo',
        usuario: 'murilo@email.com.br',
        senha: '12345678',
        foto: 'https://i.imgur.com/zEM4Z3S.jpeg',
      })
      .expect(201);

    const body = resposta.body as UsuarioResponse;
    usuarioId = body.id;
  });

  it('2 - Não deve cadastrar usuário duplicado', async () => {
    await request(app.getHttpServer() as Server)
      .post('/usuario/cadastrar')
      .send({
        nome: 'Murilo',
        usuario: 'murilo@email.com.br',
        senha: '12345678',
        foto: 'https://i.imgur.com/zEM4Z3S.jpeg',
      })
      .expect(400);
  });

  it('3 - Deve autenticar o usuário (login)', async () => {
    const resposta = await request(app.getHttpServer() as Server)
      .post('/usuario/login')
      .send({
        usuario: 'murilo@email.com.br',
        senha: '12345678',
      })
      .expect(200);

    const body = resposta.body as LoginResponse;
    token = `Bearer ${body.token}`;
  });

  it('4 - Deve listar todos os usuários', async () => {
    await request(app.getHttpServer() as Server)
      .get('/usuario/all')
      .set('Authorization', token)
      .expect(200);
  });

  it('5 - Deve atualizar um usuário', async () => {
    await request(app.getHttpServer() as Server)
      .put('/usuario/atualizar')
      .set('Authorization', token)
      .send({
        id: usuarioId,
        nome: 'Murilo atualizado',
        usuario: 'murilo-atualizado@email.com',
        senha: 'murilo456',
        foto: 'https://i.imgur.com/zEM4Z3S.jpeg',
      })
      .expect(200);
  });
});
