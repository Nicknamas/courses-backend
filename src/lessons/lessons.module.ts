import { Module } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { LessonsController } from './lessons.controller.js';
import { SequelizeModule } from '@nestjs/sequelize';
import { Lesson } from './lessons.model.js';

@Module({
  imports: [SequelizeModule.forFeature([Lesson])],
  providers: [LessonsService],
  controllers: [LessonsController]
})
export class LessonsModule {}
