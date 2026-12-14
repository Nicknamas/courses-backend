import { Module } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { LessonsController } from './lessons.controller.js';
import { SequelizeModule } from '@nestjs/sequelize';
import { Lesson } from './lessons.model.js';
import { CohortsModule } from '../cohorts/cohorts.module.js';

@Module({
  imports: [SequelizeModule.forFeature([Lesson]), CohortsModule],
  providers: [LessonsService],
  controllers: [LessonsController],
  exports: [LessonsService],
})
export class LessonsModule {}
