import { Module } from '@nestjs/common';
import { CohortsService } from './cohorts.service.js';
import { CohortsController } from './cohorts.controller.js';

@Module({
  controllers: [CohortsController],
  providers: [CohortsService],
})
export class CohortsModule {}
