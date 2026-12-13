import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateCourseDto } from './dto/create-course.dto.js'
import { UpdateCourseDto } from './dto/update-course.dto.js'
import { InjectModel } from '@nestjs/sequelize'
import { Course } from './courses.model.js'

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course)
    private readonly courseModel: typeof Course
  ) {}
  public async create(dto: CreateCourseDto): Promise<Course> {
    return await this.courseModel.create({ ...dto })
  }

  public async findAll(category_id?: string): Promise<Course[]> {
    return await this.courseModel.findAll({
      where: category_id ? { category_id } : undefined,
    })
  }

  public async findOne(id: string): Promise<Course> {
    const course = await this.courseModel.findByPk(id)

    if (!course) {
      throw new NotFoundException()
    }

    return course
  }

  public async update(id: string, dto: UpdateCourseDto): Promise<Course> {
    const course = await this.findOne(id)
    return course.update({ ...dto })
  }

  public async remove(id: string): Promise<void> {
    const course = await this.findOne(id)
    await course.destroy()
    return 
  }
}
