import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCohortDto } from './dto/create-cohort.dto.js';
import { UpdateCohortDto } from './dto/update-cohort.dto.js';
import { InjectModel } from '@nestjs/sequelize';
import { Cohort } from './cohorts.model.js';

@Injectable()
export class CohortsService {
  constructor(
    @InjectModel(Cohort)
    private readonly cohortModel: typeof Cohort
  ) {}

  public async create(dto: CreateCohortDto): Promise<Cohort> {
    return await this.cohortModel.create({ ...dto })
  }

  public async findAll(course_id?: string): Promise<Cohort[]> {
    return await this.cohortModel.findAll({
      where: course_id ? { course_id } : undefined
    })
  }

  public async findOne(id: string): Promise<Cohort> {
    const cohort = await this.cohortModel.findByPk(id)
    if (!cohort) {
      throw new NotFoundException()
    }
    return cohort
  }

  public async update(id: string, dto: UpdateCohortDto): Promise<Cohort> {
    const cohort = await this.findOne(id)

    return cohort.update({ ...dto })
  }

  public async remove(id: string): Promise<void> {
    const cohort = await this.findOne(id)
    await cohort.destroy()
    return
  }
}
