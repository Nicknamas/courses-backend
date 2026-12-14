import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { UserUpdateDto } from './dto/user-update.dto.js';
import { User } from './users.model.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User
  ) {}

  public findAll(): Promise<User[]> {
    return this.userModel.findAll({ attributes: { exclude: ['password'] }})
  }

  public async update(id: string, dto: UserUpdateDto): Promise<User> {
    const user = await this.findById(id)
    return user.update(dto)
  }

  public async findById(id: string): Promise<User> {
    const user = await this.userModel.findByPk(id, { attributes: { exclude: ['password'] } })
    if (!user) {
      throw new NotFoundException(`Not founded user with id: ${id}`)
    }
    return user
  }

  public async findByUsername(username: string): Promise<User> {
    const user = await this.userModel.findOne({ where: { username }})
    if (!user) {
      throw new NotFoundException(`Not founded user with username: ${username}`)
    }
    return user
  }

  public async exists(username: string): Promise<boolean> {
    const count = await this.userModel.count({ where: { username } })
    return count > 0
  }

  public async create(data: Partial<User>): Promise<User> {
    return this.userModel.create({ ...data })
  }
}
