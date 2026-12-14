import { Body, Controller, ForbiddenException, Get, Param, ParseUUIDPipe, Patch, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import type { JwtPayload } from '../auth/interfaces/jwt-payload.interface.js';
import { Role } from '../common/enums/role.enums.js';
import { UserUpdateDto } from './dto/user-update.dto.js';
import { UserDto } from './dto/user-profile.dto.js';
import { UsersService } from './users.service.js';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOkResponse({ type: [UserDto] })
  async findAll(@Req() { user }: Request & { user: JwtPayload }) {
    const currentUser = await this.usersService.findById(user.sub)

    if (currentUser.role !== Role.ADMIN) {
      throw new ForbiddenException()
    }

    return await this.usersService.findAll()
  }

  @Get(':userId')
  @ApiOkResponse({ type: UserDto })
  async findOne(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Req() { user }: Request & { user: JwtPayload },
  ) {
    this.assertOwnProfile(userId, user)
    return await this.usersService.findById(userId)
  }

  @Patch(':userId')
  @ApiOkResponse({ type: UserDto })
  async update(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Req() { user }: Request & { user: JwtPayload },
    @Body() dto: UserUpdateDto,
  ) {
    this.assertOwnProfile(userId, user)
    return await this.usersService.update(userId, dto)
  }

  private assertOwnProfile(userId: string, user: JwtPayload) {
    if (userId !== user.sub) {
      throw new ForbiddenException()
    }
  }
}
