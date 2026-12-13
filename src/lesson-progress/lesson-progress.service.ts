import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonProgressDto } from './dto/create-lesson-progress.dto.js';
import { UpdateLessonProgressDto } from './dto/update-lesson-progress.dto.js';
import { InjectModel } from '@nestjs/sequelize';
import { LessonProgress } from './lesson-progress.model.js';

@Injectable()
export class LessonProgressService {
  constructor(
    @InjectModel(LessonProgress)
    private readonly lessonProgress: typeof LessonProgress
  ) {}

  public async create(dto: CreateLessonProgressDto): Promise<LessonProgress> {
    return await this.lessonProgress.create({ ...dto })
  }

  public async findAll(): Promise<LessonProgress[]> {
    return await this.lessonProgress.findAll()
  }

  public async findOne(id: string): Promise<LessonProgress> {
    const lessonProgress = await this.lessonProgress.findByPk(id)

    if (!lessonProgress) {
      throw new NotFoundException()
    }

    return lessonProgress
  }

  public async update(id: string, dto: UpdateLessonProgressDto): Promise<LessonProgress> {
    const lessonProgress = await this.findOne(id) 

    return await lessonProgress.update({ ...dto })
  }

  public async remove(id: string): Promise<void> {
    const lessonProgress = await this.findOne(id)
    await lessonProgress.destroy()
    return 
  }
}
