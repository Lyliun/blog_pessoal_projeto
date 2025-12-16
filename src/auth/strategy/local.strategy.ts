import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { authService } from '../services/auth.service';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: authService) {
    super({
      usernameField: 'usuario',
      passwordField: 'senha',
    });
  }

  async validate(usuario: string, senha: string): Promise<Usuario> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const usuarioValidado = await this.authService.validateUser(usuario, senha);

    if (!usuarioValidado) {
      throw new UnauthorizedException('Usuário ou senha inválidos');
    }

    return usuarioValidado as Usuario;
  }
}
