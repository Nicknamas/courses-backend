import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import type { CreateEnrollmentDto } from './dto/create-enrollment.dto.js';
import { Enrollment } from './enrollments.model.js';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectModel(Enrollment)
    private readonly enrollmentModel: typeof Enrollment,
  ) {}

  public create({ cohort_id, userId }: CreateEnrollmentDto): Promise<Enrollment> {
    return this.enrollmentModel.create({ cohort_id, learner_id: userId })
  }

  public findAll(learner_id?: string): Promise<Enrollment[]> {
    return this.enrollmentModel.findAll({ 
      where: { 
        ...(learner_id !== undefined && { learner_id })
      } 
    })
  }
}
