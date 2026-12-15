import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class CreateEnrollmentDto {
  @ApiProperty({ type: String, format: 'uuid' })
  @IsUUID()
  declare cohort_id: string

  @ApiProperty({ type: String, format: 'uuid' })
  @IsUUID()
  declare userId: string
}
