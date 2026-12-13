import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common'
import { ApiOkResponse } from '@nestjs/swagger'
import { Category } from './categories.model.js'
import { CategoriesService } from './categories.service.js'
import { CreateCategoryDto } from './dto/create-category.dto.js'
import { UpdateCategoryDto } from './dto/update-category.dto.js'

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto)
  }

  @Get()
  @ApiOkResponse({ type: [Category] })
  findAll() {
    return this.categoriesService.findAll()
  }

  @Get(':id')
  @ApiOkResponse({ type: Category })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.categoriesService.findOne(id)
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoriesService.update(id, updateCategoryDto)
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.categoriesService.remove(id)
  }
}
