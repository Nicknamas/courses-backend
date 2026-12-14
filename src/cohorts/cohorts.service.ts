import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Cohort } from './cohorts.model.js';
import type { CreateCohortDto } from './dto/create-cohort.dto.js';
import type { UpdateCohortDto } from './dto/update-cohort.dto.js';

@Injectable()
export class CohortsService {
  constructor(
    @InjectModel(Cohort)
    private readonly cohortModel: typeof Cohort,
  ) {}

  public async create(dto: CreateCohortDto): Promise<Cohort> {
    const start_date = new Date(dto.start_date)
    const end_date = new Date(dto.end_date)
    this.validateDates(start_date, end_date)
    return this.cohortModel.create({ ...dto, start_date, end_date })
  }

  public findAll({ course_id, is_published }: { course_id?: string; is_published?: boolean } = {}): Promise<Cohort[]> {
    return this.cohortModel.findAll({
      where: {
        ...(is_published !== undefined && { is_published }),
        ...(course_id !== undefined && { course_id }),
      },
    })
  }

  public async findById(id: string): Promise<Cohort> {
    const cohort = await this.cohortModel.findByPk(id)
    if (!cohort) {
      throw new NotFoundException()
    }
    return cohort
  }

  public async update(id: string, dto: UpdateCohortDto): Promise<Cohort> {
    const cohort = await this.findById(id)
    const { capacity } = dto
    const start_date = dto.start_date === undefined ? undefined : new Date(dto.start_date)
    const end_date = dto.end_date === undefined ? undefined : new Date(dto.end_date)

    if (start_date || end_date) {
      this.validateDates(start_date ?? cohort.start_date, end_date ?? cohort.end_date)
    }
    if (capacity !== undefined && capacity < cohort.enrolled) {
      throw new BadRequestException('capacity cannot be less than enrolled')
    }

    return cohort.update({ ...dto, capacity, start_date, end_date })
  }

  public async remove(id: string): Promise<void> {
    const cohort = await this.findById(id)
    await cohort.destroy()
  }

  private validateDates(start: Date, end: Date): void {
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
      throw new BadRequestException('start_date and end_date must be valid dates')
    }
    if (start > end) {
      throw new BadRequestException('end_date cannot be before start_date')
    }
  }
}
