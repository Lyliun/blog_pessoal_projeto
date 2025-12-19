import { forwardRef, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './controllers/auth.controller';
import { authService } from './services/auth.service';
import { LocalStrategy } from './strategy/local.strategy';
import { Bcrypt } from './bcrypt/bcrypt';
import { jwtConstants } from './constants/constants';
import { UsuarioModule } from '../usuario/usuario.module';
import { JwtStrategy } from './strategy/jwt.strategy';

@Module({
  imports: [
    forwardRef(() => UsuarioModule),
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AuthController],
  providers: [authService, Bcrypt, LocalStrategy, JwtStrategy],
  exports: [authService, Bcrypt],
})
export class AuthModule {}
