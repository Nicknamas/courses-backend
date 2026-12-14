import { Module } from '@nestjs/common'
import { CoursesService } from './courses.service.js'
import { CoursesController } from './courses.controller.js'
import { SequelizeModule } from '@nestjs/sequelize'
import { Course } from './courses.model.js'

@Module({
  imports: [SequelizeModule.forFeature([Course])],
  controllers: [CoursesController],
  providers: [CoursesService],
  exports: [CoursesService],
})
export class CoursesModule {}
