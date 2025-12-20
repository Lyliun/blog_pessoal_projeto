import { Controller, Get, Res } from '@nestjs/common';
import express from 'express';
import { ApiExcludeEndpoint } from '@nestjs/swagger';

@Controller()
export class AppController {
  @ApiExcludeEndpoint()
  @Get()
  redirect(@Res() resposta: express.Response) {
    return resposta.redirect('/swagger');
  }
}
