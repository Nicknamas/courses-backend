import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateCourseDto } from './dto/create-course.dto.js'
import { UpdateCourseDto } from './dto/update-course.dto.js'
import { InjectModel } from '@nestjs/sequelize'
import { Op } from 'sequelize'
import { Course } from './courses.model.js'
import type { CourseCatalogDto, CourseCatalogQueryDto } from './dto/course-catalog.dto.js'

const catalogPageSize = 12

type CourseFilters = {
  author_id?: string
  category_id?: string
  is_published?: boolean
}

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course)
    private readonly courseModel: typeof Course
  ) {}
  public create(dto: CreateCourseDto): Promise<Course> {
    return this.courseModel.create({ ...dto })
  }

  public findAll({ author_id, category_id, is_published }: CourseFilters = {}): Promise<Course[]> {
    return this.courseModel.findAll({
      where: {
        ...(author_id !== undefined && { author_id }),
        ...(category_id !== undefined && { category_id }),
        ...(is_published !== undefined && { is_published }),
      },
    })
  }

  public async findCatalog({ page, categoryId, search, levels }: CourseCatalogQueryDto): Promise<CourseCatalogDto> {
    const term = search?.trim()

    const pattern = term && `%${term.replace(/[\\%_]/g, '\\$&')}%`

    const [pageResult, counts] = await Promise.all([
      this.courseModel.findAndCountAll({
        where: {
          ...(categoryId && { category_id: categoryId }),
          ...(levels?.length && { level: { [Op.in]: levels } }),
          ...(pattern && {
            [Op.or]: [
              { title: { [Op.iLike]: pattern } },
              { description: { [Op.iLike]: pattern } },
            ],
          }),
        },
        order: [['createdAt', 'DESC'], ['id', 'ASC']],
        limit: catalogPageSize,
        offset: (page - 1) * catalogPageSize,
      }),
      this.courseModel.count({
        group: ['category_id', 'level'],
      }),
    ])

    const categoryCounts: Record<string, number> = { all: 0 }
    const levelCounts: Record<string, number> = {}

    for (const { category_id, level, count } of counts) {
      const categoryKey = String(category_id)
      const levelKey = String(level)

      categoryCounts.all += count

      categoryCounts[categoryKey] = (categoryCounts[categoryKey] ?? 0) + count
      levelCounts[levelKey] = (levelCounts[levelKey] ?? 0) + count
    }

    return {
      courses: pageResult.rows,
      total: pageResult.count,
      totalPages: Math.ceil(pageResult.count / catalogPageSize),
      categoryCounts,
      levelCounts,
    }
  }

  public async findById(id: string): Promise<Course> {
    const course = await this.courseModel.findByPk(id)
    if (!course) {
      throw new NotFoundException()
    }
    return course
  }

  public async update(id: string, dto: UpdateCourseDto): Promise<Course> {
    const course = await this.findById(id)
    return course.update({ ...dto })
  }

  public async remove(id: string): Promise<void> {
    const course = await this.findById(id)
    await course.destroy()
    return
  }
}
