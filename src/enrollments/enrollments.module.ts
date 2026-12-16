import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Cohort } from '../cohorts/cohorts.model.js';
import { EnrollmentsController } from './enrollments.controller.js';
import { Enrollment } from './enrollments.model.js';
import { EnrollmentsService } from './enrollments.service.js';

@Module({
  imports: [SequelizeModule.forFeature([Enrollment, Cohort])],
  controllers: [EnrollmentsController],
  providers: [EnrollmentsService],
})
export class EnrollmentsModule {}
