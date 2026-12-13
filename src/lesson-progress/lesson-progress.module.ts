import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize'
import { LessonProgress } from './lesson-progress.model.js'
import { LessonProgressService } from './lesson-progress.service.js';
import { LessonProgressController } from './lesson-progress.controller.js';

@Module({
  imports: [SequelizeModule.forFeature([LessonProgress])],
  controllers: [LessonProgressController],
  providers: [LessonProgressService],
})
export class LessonProgressModule {}
