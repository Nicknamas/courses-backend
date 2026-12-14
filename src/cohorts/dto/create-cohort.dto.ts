import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsInt, IsUUID, Min } from 'class-validator';

export class CreateCohortDto {
  @IsInt()
  @Min(0)
  number: number

  @IsUUID()
  course_id: string

  @ApiProperty({ type: String, format: 'uuid' })
  @IsUUID()
  mentor_id: string

  @IsInt()
  @Min(0)
  capacity: number

  @IsDateString({ strict: true, strictSeparator: true })
  start_date: string

  @IsDateString({ strict: true, strictSeparator: true })
  end_date: string

  @ApiProperty({ type: Boolean })
  @IsBoolean()
  is_published: boolean
}
