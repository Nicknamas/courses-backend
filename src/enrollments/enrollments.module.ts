import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Enrollment } from './enrollments.model.js';

@Module({
  imports: [SequelizeModule.forFeature([Enrollment])],
})
export class EnrollmentsModule {}
