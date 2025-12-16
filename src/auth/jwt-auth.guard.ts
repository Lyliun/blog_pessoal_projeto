import { forwardRef, Module } from '@nestjs/common';
import { Bcrypt } from '../auth/bcrypt/bcrypt';
import { authService } from './services/auth.service';
import { LocalStrategy } from './strategy/local.strategy';
import { UsuarioModule } from '../usuario/usuario.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants/constants';
import { AuthController } from './controllers/auth.controller';
import { JwtStrategy } from './strategy/jwt.strategy';
import { AuthGuard } from '@nestjs/passport';

@Module({
  imports: [
    forwardRef(() => UsuarioModule),
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '1h' },
    }),
  ],

  controllers: [AuthController],
  providers: [authService, Bcrypt, LocalStrategy, JwtStrategy],
  exports: [Bcrypt],
})
export class JwtAuthGuard extends AuthGuard('jwt') {}
