export class Bcrypt {
  async criptografarSenha(senha: string): Promise<string> {
    const saltRounds: number = 10;
    const bcrypt = await import('bcrypt');
    const hashedPassword = await bcrypt.hash(senha, saltRounds);
    return hashedPassword;
  }

  async compararSenha(senha: string, hashedPassword: string): Promise<boolean> {
    const bcrypt = await import('bcrypt');
    return bcrypt.compare(senha, hashedPassword);
  }
}
