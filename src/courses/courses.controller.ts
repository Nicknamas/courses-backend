import { Controller, Get, Post, Body, Patch, Param, Delete, ParseBoolPipe, ParseUUIDPipe, Query } from '@nestjs/common'
import { ApiCreatedResponse, ApiOkResponse, ApiQuery } from '@nestjs/swagger'
import { Course } from './courses.model.js'
import { CoursesService } from './courses.service.js'
import { CourseCatalogDto, CourseCatalogQueryDto } from './dto/course-catalog.dto.js'
import { CreateCourseDto } from './dto/create-course.dto.js'
import { UpdateCourseDto } from './dto/update-course.dto.js'

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @ApiCreatedResponse({ type: Course })
  create(@Body() dto: CreateCourseDto) {
    return this.coursesService.create(dto)
  }

  @Get()
  @ApiOkResponse({ type: [Course] })
  @ApiQuery({ name: 'categoryId', required: false, type: String })
  @ApiQuery({ name: 'isPublished', required: false, type: Boolean })
  findAll(
    @Query('categoryId', new ParseUUIDPipe({ optional: true })) categoryId: string | undefined,
    @Query('isPublished', new ParseBoolPipe({ optional: true })) isPublished: boolean | undefined,
  ) {
    return this.coursesService.findAll({ category_id: categoryId, is_published: isPublished })
  }

  @Get('catalog')
  @ApiOkResponse({ type: CourseCatalogDto })
  findCatalog(@Query() query: CourseCatalogQueryDto) {
    return this.coursesService.findCatalog(query)
  }

  @Get(':id')
  @ApiOkResponse({ type: Course })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.coursesService.findById(id)
  }

  @Patch(':id')
  @ApiOkResponse({ type: Course })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.coursesService.update(id, dto)
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.coursesService.remove(id)
  }
}
