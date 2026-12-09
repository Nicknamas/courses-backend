import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto.js';
import bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto.js';
import { JwtPayload } from './interfaces/jwt-payload.interface.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  public async register(dto: RegisterDto) {
    if (await this.usersService.exists(dto.username)) {
      throw new ConflictException(`User with provided username already exists`)
    }

    const passwordHash = await bcrypt.hash(dto.password, 10)

    const user = await this.usersService.create({
      ...dto,
      password: passwordHash,
    })

    return user
  }

  public async login(dto: LoginDto) {
    const user = await this.usersService.findByUsername(dto.username)

    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Login or password is incorrect')
    }

    const payload: JwtPayload = {
      sub: user.id,
    }

    return {
      access_token: await this.jwtService.signAsync(payload)
    }
  }
}
