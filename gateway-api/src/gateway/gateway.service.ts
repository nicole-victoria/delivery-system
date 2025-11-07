// gateway-api/src/gateway/gateway.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import axios from 'axios';
import { Request, Response } from 'express';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class GatewayService {
  constructor(private readonly authService: AuthService) {}

  private serviceMap = {
    menu: 'http://localhost:3001',
    order: 'http://localhost:3002',
    delivery: 'http://localhost:3003',
  };

  async proxyRequest(service: string, req: Request, res: Response) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) throw new UnauthorizedException('Token ausente');

    const token = authHeader.split(' ')[1];
    await this.authService.validateToken(token);

    const baseUrl = this.serviceMap[service];
    if (!baseUrl) throw new UnauthorizedException('Serviço inválido');

    try {
      const response = await axios({
        method: req.method as any,
        url: `${baseUrl}${req.originalUrl}`,
        data: req.body,
      });
      res.status(response.status).json(response.data);
    } catch (error) {
      res
        .status(error.response?.status || 500)
        .json(error.response?.data || 'Erro interno');
    }
  }
}
