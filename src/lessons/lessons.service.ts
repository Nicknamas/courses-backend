import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Lesson } from './lessons.model.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Injectable()
export class LessonsService {
  constructor(
    @InjectModel(Lesson)
    private readonly lessonModel: typeof Lesson
  ) {}

  public async findOne(id: string): Promise<Lesson> {
    const lesson = await this.lessonModel.findByPk(id)

    if (!lesson) {
      throw new NotFoundException()
    }

    return lesson
  }

  public async findAll(cohort_id?: string): Promise<Lesson[]> {
    return await this.lessonModel.findAll({ 
      attributes: { exclude: ['data'], },
      where: cohort_id ? { cohort_id } : undefined
    })
  }

  public async create(dto: CreateLessonDto): Promise<Lesson> {
    return await this.lessonModel.create({ ...dto })
  }

  public async update(id: string, dto: UpdateLessonDto): Promise<Lesson> {
    const lesson = await this.findOne(id)
    return lesson.update({ ...dto })
  }

  public async remove(id: string): Promise<void> {
    const lesson = await this.findOne(id)
    await lesson.destroy()
    return
  }
}
