import { Injectable } from '@nestjs/common';
import { UsuarioService } from '../../usuario/services/usuario.service';
import { JwtService } from '@nestjs/jwt';
import { Bcrypt } from '../bcrypt/bcrypt';
import { UsuarioLogin } from '../entities/usuariologin.entity';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Injectable()
export class AuthService {
  constructor(
    private usuarioService: UsuarioService,
    private jwtService: JwtService,
    private bcrypt: Bcrypt,
  ) {}
  async validateUser(usuario: string, senha: string): Promise<Usuario | null> {
    const buscaUsuario = await this.usuarioService.findByUsuario(usuario);

    if (!buscaUsuario) {
      return null;
    }

    const validaSenha = await this.bcrypt.compararSenha(
      senha,
      buscaUsuario.senha,
    );

    if (validaSenha) {
      return buscaUsuario;
    }

    return null;
  }

  async login(usuarioLogin: UsuarioLogin) {
    const payload = { sub: usuarioLogin.usuario };

    const buscaUsuario = await this.usuarioService.findByUsuario(
      usuarioLogin.usuario,
    );

    return {
      id: buscaUsuario?.id,
      nome: buscaUsuario?.nome,
      usuario: buscaUsuario?.usuario,
      senha: '',
      foto: buscaUsuario?.foto,
      token: this.jwtService.sign(payload),
    };
  }
}
