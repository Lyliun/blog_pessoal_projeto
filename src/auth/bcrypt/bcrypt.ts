import * as bcrypt from 'bcrypt';

export class Bcrypt {
  async criptografarSenha(senha: string): Promise<string> {
    return bcrypt.hash(senha, 10);
  }

  async compararSenha(
    senhaDigitada: string,
    senhaBanco: string,
  ): Promise<boolean> {
    return bcrypt.compare(senhaDigitada, senhaBanco);
  }
}
