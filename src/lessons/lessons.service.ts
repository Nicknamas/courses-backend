import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CohortsService } from '../cohorts/cohorts.service.js';
import { Lesson, type LessonSummary } from './lessons.model.js';
import type { CreateLessonDto } from './dto/create-lesson.dto.js';
import type { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Injectable()
export class LessonsService {
  constructor(
    @InjectModel(Lesson)
    private readonly lessonModel: typeof Lesson,
    private readonly cohortsService: CohortsService,
  ) {}

  public async findById(id: string): Promise<Lesson> {
    const lesson = await this.lessonModel.findByPk(id)
    if (!lesson) {
      throw new NotFoundException()
    }
    return lesson
  }

  public findAll({ cohort_id }: { cohort_id?: string } = {}): Promise<LessonSummary[]> {
    return this.lessonModel.findAll({
      attributes: { exclude: ['data'] },
      where: cohort_id === undefined ? undefined : { cohort_id },
    })
  }

  public async create(dto: CreateLessonDto): Promise<Lesson> {
    await this.cohortsService.findById(dto.cohort_id)
    return this.lessonModel.create({ ...dto })
  }

  public async update(id: string, dto: UpdateLessonDto): Promise<Lesson> {
    const lesson = await this.findById(id)
    return lesson.update({ ...dto })
  }

  public async remove(id: string): Promise<void> {
    const lesson = await this.findById(id)
    await lesson.destroy()
  }
}
