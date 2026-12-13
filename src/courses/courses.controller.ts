import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, Query } from '@nestjs/common'
import { ApiOkResponse, ApiQuery } from '@nestjs/swagger'
import { Course } from './courses.model.js'
import { CoursesService } from './courses.service.js'
import { CreateCourseDto } from './dto/create-course.dto.js'
import { UpdateCourseDto } from './dto/update-course.dto.js'

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  create(@Body() createCourseDto: CreateCourseDto) {
    return this.coursesService.create(createCourseDto)
  }

  @Get()
  @ApiOkResponse({ type: [Course] })
  @ApiQuery({ name: 'categoryId', required: false, type: String })
  findAll(@Query('categoryId', new ParseUUIDPipe({ optional: true })) categoryId?: string) {
    return this.coursesService.findAll(categoryId)
  }

  @Get(':id')
  @ApiOkResponse({ type: Course })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.coursesService.findOne(id)
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateCourseDto: UpdateCourseDto) {
    return this.coursesService.update(id, updateCourseDto)
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.coursesService.remove(id)
  }
}
