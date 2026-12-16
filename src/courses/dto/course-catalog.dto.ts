import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Transform, Type } from 'class-transformer'
import { IsArray, IsEnum, IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator'
import { Level } from '../../common/enums/level.enums.js'
import { Course } from '../courses.model.js'

export class CourseCatalogQueryDto {
  @ApiPropertyOptional({ type: Number, default: 1, minimum: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page = 1

  @ApiPropertyOptional({ type: String, format: 'uuid' })
  @IsOptional()
  @IsUUID()
  categoryId?: string

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @IsString()
  search?: string

  @ApiPropertyOptional({ enum: Level, isArray: true })
  @Transform(({ value }) => Array.isArray(value) ? value : [value])
  @IsOptional()
  @IsArray()
  @IsEnum(Level, { each: true })
  levels?: Level[]
}

export class CourseCatalogDto {
  @ApiProperty({ type: [Course] })
  declare courses: Course[]

  @ApiProperty()
  declare total: number

  @ApiProperty()
  declare totalPages: number

  @ApiProperty({ type: 'object', additionalProperties: { type: 'integer' } })
  declare categoryCounts: Record<string, number>

  @ApiProperty({ type: 'object', additionalProperties: { type: 'integer' } })
  declare levelCounts: Record<string, number>
}
