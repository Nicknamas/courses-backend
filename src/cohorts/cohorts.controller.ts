import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common'
import { ApiOkResponse } from '@nestjs/swagger';
import { Cohort } from './cohorts.model.js';
import { CohortsService } from './cohorts.service.js';
import { CreateCohortDto } from './dto/create-cohort.dto.js';
import { UpdateCohortDto } from './dto/update-cohort.dto.js';

@Controller('cohorts')
export class CohortsController {
  constructor(private readonly cohortsService: CohortsService) {}

  @Post()
  create(@Body() createCohortDto: CreateCohortDto) {
    return this.cohortsService.create(createCohortDto);
  }

  @Get()
  @ApiOkResponse({ type: [Cohort] })
  findAll() {
    return this.cohortsService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: Cohort })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.cohortsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateCohortDto: UpdateCohortDto) {
    return this.cohortsService.update(id, updateCohortDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.cohortsService.remove(id);
  }
}
