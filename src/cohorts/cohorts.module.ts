import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { CohortsService } from './cohorts.service.js';
import { CohortsController } from './cohorts.controller.js';
import { Cohort } from './cohorts.model.js';

@Module({
  imports: [SequelizeModule.forFeature([Cohort])],
  controllers: [CohortsController],
  providers: [CohortsService],
  exports: [CohortsService],
})
export class CohortsModule {}
