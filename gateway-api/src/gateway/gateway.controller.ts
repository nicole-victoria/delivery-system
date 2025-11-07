// src/gateway/gateway.controller.ts
import { Controller, All, Req, Res, Param } from '@nestjs/common';
import { GatewayService } from './gateway.service';
import type { Request, Response } from 'express';

@Controller()
export class GatewayController {
  constructor(private readonly gatewayService: GatewayService) {}

  // Captura as rotas dos microsserviços 
  @All(':service')
  async handleRootRequest(
    @Param('service') service: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    return this.gatewayService.proxyRequest(service, req, res);
  }

  // Captura as rotas dos microsserviços e ramificações
  @All(':service/*')
  async handleNestedRequest(
    @Param('service') service: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    return this.gatewayService.proxyRequest(service, req, res);
  }
}

