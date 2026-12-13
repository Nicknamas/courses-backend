import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { LessonProgress } from './lesson-progress.model.js';
import { LessonProgressService } from './lesson-progress.service.js';
import { CreateLessonProgressDto } from './dto/create-lesson-progress.dto.js';
import { UpdateLessonProgressDto } from './dto/update-lesson-progress.dto.js';

@Controller('lesson-progress')
export class LessonProgressController {
  constructor(private readonly lessonProgressService: LessonProgressService) {}

  @Post()
  create(@Body() dto: CreateLessonProgressDto) {
    return this.lessonProgressService.create(dto);
  }

  @Get()
  @ApiOkResponse({ type: [LessonProgress] })
  findAll() {
    return this.lessonProgressService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: LessonProgress })
  findOne(@Param('id') id: string) {
    return this.lessonProgressService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateLessonProgressDto) {
    return this.lessonProgressService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lessonProgressService.remove(id);
  }
}
