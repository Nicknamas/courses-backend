import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateCourseDto } from './dto/create-course.dto.js'
import { UpdateCourseDto } from './dto/update-course.dto.js'
import { InjectModel } from '@nestjs/sequelize'
import { Course } from './courses.model.js'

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
