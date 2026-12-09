import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Controller('lessons')
export class LessonsController {
  constructor(
    private readonly lessonsService: LessonsService
  ) {}

  @Post()
  public create(@Body() dto: CreateLessonDto) {
    return this.lessonsService.create(dto)
  }

  @Get()
  public findAll() {
    return this.lessonsService.findAll()
  }

  @Get(':id')
  public findOne(@Param() id: string) {
    return this.lessonsService.findOne(id)
  }

  @Patch(':id')
  public update(@Param() id: string, @Body() dto: UpdateLessonDto) {
    return this.lessonsService.update(id, dto)
  }

  @Delete(':id')
  public remove(@Param() id: string) {
    return this.lessonsService.remove(id)
  }
}
