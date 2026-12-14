import { ApiProperty } from '@nestjs/swagger'
import { IsBoolean, IsEnum, IsNotEmpty, IsString, IsUUID } from 'class-validator'
import { Level } from '../../common/enums/level.enums.js'

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  title: string

  @IsString()
  @IsNotEmpty()
  description: string

  @ApiProperty({ enum: Level })
  @IsEnum(Level)
  level: Level

  @IsUUID()
  category_id: string

  @ApiProperty({ type: String, format: 'uuid' })
  @IsUUID()
  author_id: string

  @ApiProperty({ type: Boolean })
  @IsBoolean()
  is_published: boolean
}
