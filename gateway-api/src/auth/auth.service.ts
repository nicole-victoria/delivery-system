// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginDto } from './dto/login-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class AuthService {
  private users: User[] = [];
  private idCounter = 1;

  constructor(private jwtService: JwtService) {}

  async register(dto: RegisterUserDto) {
    const hashed = await bcrypt.hash(dto.password, 10);
    const newUser: User = {
      id: this.idCounter++,
      username: dto.username,
      password: hashed,
    };
    this.users.push(newUser);
    return { message: 'Usuário registrado com sucesso!' };
  }

  async login(dto: LoginDto) {
    const user = this.users.find((u) => u.username === dto.username);
    if (!user) throw new UnauthorizedException('Usuário não encontrado');

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException('Senha inválida');

    const payload = { sub: user.id, username: user.username };
    const token = this.jwtService.sign(payload);
    return { access_token: token };
  }

  async validateToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch {
      throw new UnauthorizedException('Token inválido');
    }
  }
}
