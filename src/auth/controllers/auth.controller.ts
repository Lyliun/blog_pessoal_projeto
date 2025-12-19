import {
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { authService } from '../services/auth.service';
import { LocalAuthGuard } from '../guard/local-auth.guard';
import { UsuarioLogin } from '../entities/usuariologin.entity';

@Controller('usuario')
export class AuthController {
  constructor(private readonly authService: authService) {}

  @UseGuards(LocalAuthGuard)
  @Post('/login')
  @HttpCode(HttpStatus.OK)
  login(@Request() req: { user: UsuarioLogin }): Promise<any> {
    return this.authService.login(req.user);
  }
}
