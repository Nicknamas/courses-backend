import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Cohort } from '../cohorts/cohorts.model.js';
import type { CreateEnrollmentDto } from './dto/create-enrollment.dto.js';
import { Enrollment } from './enrollments.model.js';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectModel(Enrollment)
    private readonly enrollmentModel: typeof Enrollment,
    @InjectModel(Cohort)
    private readonly cohortModel: typeof Cohort,
    @InjectConnection()
    private readonly sequelize: Sequelize,
  ) {}

  public create(dto: CreateEnrollmentDto): Promise<Enrollment> {
    return this.sequelize.transaction(async (transaction) => {
      const cohort = await this.cohortModel.findByPk(dto.cohort_id, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      })

      if (!cohort) {
        throw new NotFoundException('Cohort not found')
      }

      const enrollment = { cohort_id: dto.cohort_id, learner_id: dto.userId }

      const existing = await this.enrollmentModel.findOne({
        where: enrollment,
        transaction,
      })

      if (existing) {
        throw new ConflictException('User is already enrolled in this cohort')
      }

      if (cohort.enrolled >= cohort.capacity) {
        throw new ConflictException('Cohort is full')
      }

      await cohort.increment('enrolled', { transaction })
      return this.enrollmentModel.create(enrollment, { transaction })
    })
  }

  public findAll(learner_id?: string): Promise<Enrollment[]> {
    return this.enrollmentModel.findAll({ 
      where: { 
        ...(learner_id !== undefined && { learner_id })
      } 
    })
  }
}
