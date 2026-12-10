import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/sequelize'
import { ForeignKeyConstraintError } from 'sequelize'
import { Category } from './categories.model.js'
import { CreateCategoryDto } from './dto/create-category.dto.js'
import { UpdateCategoryDto } from './dto/update-category.dto.js'

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category)
    private readonly categoryModel: typeof Category,
  ) {}

  create(dto: CreateCategoryDto): Promise<Category> {
    return this.categoryModel.create({ ...dto })
  }

  findAll(): Promise<Category[]> {
    return this.categoryModel.findAll()
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryModel.findByPk(id)
    if (!category) {
      throw new NotFoundException()
    }
    return category
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id)
    return category.update({ ...dto })
  }

  async remove(id: string): Promise<void> {
    const category = await this.findOne(id)
    try {
      await category.destroy()
    } catch (error) {
      if (error instanceof ForeignKeyConstraintError) {
        throw new ConflictException('Category is used by a course')
      }
      throw error
    }
  }
}
