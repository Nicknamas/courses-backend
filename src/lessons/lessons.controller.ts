import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { Lesson, LessonSummary } from './lessons.model.js';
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
  @ApiOkResponse({ type: [LessonSummary] })
  @ApiQuery({ name: 'cohortId', required: false, type: String })
  public findAll(@Query('cohortId', new ParseUUIDPipe({ optional: true })) cohortId?: string) {
    return this.lessonsService.findAll(cohortId)
  }

  @Get(':id')
  @ApiParam({ name: 'id', schema: { type: 'string', format: 'uuid' } })
  @ApiOkResponse({ type: Lesson })
  public findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.lessonsService.findOne(id)
  }

  @Patch(':id')
  @ApiParam({ name: 'id', schema: { type: 'string', format: 'uuid' } })
  public update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateLessonDto) {
    return this.lessonsService.update(id, dto)
  }

  @Delete(':id')
  @ApiParam({ name: 'id', schema: { type: 'string', format: 'uuid' } })
  public remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.lessonsService.remove(id)
  }
}
