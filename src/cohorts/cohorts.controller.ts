import { Controller, Get, Post, Body, Patch, Param, Delete, ParseBoolPipe, ParseUUIDPipe, Query } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiQuery } from '@nestjs/swagger';
import { Cohort } from './cohorts.model.js';
import { CohortsService } from './cohorts.service.js';
import { CreateCohortDto } from './dto/create-cohort.dto.js';
import { UpdateCohortDto } from './dto/update-cohort.dto.js';

@Controller('cohorts')
export class CohortsController {
  constructor(private readonly cohortsService: CohortsService) {}

  @Post()
  @ApiCreatedResponse({ type: Cohort })
  create(@Body() dto: CreateCohortDto) {
    return this.cohortsService.create(dto);
  }

  @Get()
  @ApiOkResponse({ type: [Cohort] })
  @ApiQuery({ name: 'courseId', required: false, type: String })
  @ApiQuery({ name: 'isPublished', required: false, type: Boolean })
  findAll(
    @Query('courseId', new ParseUUIDPipe({ optional: true })) courseId: string | undefined,
    @Query('isPublished', new ParseBoolPipe({ optional: true })) isPublished: boolean | undefined,
  ) {
    return this.cohortsService.findAll({ course_id: courseId, is_published: isPublished });
  }

  @Get(':id')
  @ApiOkResponse({ type: Cohort })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.cohortsService.findById(id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: Cohort })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCohortDto,
  ) {
    return this.cohortsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.cohortsService.remove(id);
  }
}
