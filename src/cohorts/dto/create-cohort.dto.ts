import { IsDateString, IsInt, IsUUID, Min } from "class-validator";

export class CreateCohortDto {
  @IsInt()
  @Min(0)
  number: number

  @IsInt()
  @Min(0)
  capacity: number

  @IsInt()
  @Min(0)
  enrolled: number

  @IsDateString()
  start_date: Date

  @IsDateString()
  end_date: Date

  @IsUUID()
  mentor_id: string
}
