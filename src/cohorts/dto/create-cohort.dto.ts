import { IsDateString, IsInt, IsUUID, Min } from "class-validator";

export class CreateCohortDto {
  @IsInt()
  @Min(0)
  number: number

  @IsUUID()
  course_id: string

  @IsInt()
  @Min(0)
  capacity: number

  @IsInt()
  @Min(0)
  enrolled: number

  @IsDateString()
  start_date: string

  @IsDateString()
  end_date: string

  @IsUUID()
  mentor_id: string
}
