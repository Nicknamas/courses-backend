import { IsInt, IsNotEmpty, IsString, IsUUID, Min } from "class-validator"

export class CreateLessonDto {
  @IsString()
  @IsNotEmpty()
  title: string

  @IsInt()
  @Min(0)
  day: number

  @IsUUID()
  cohort_id: string

  @IsString()
  @IsNotEmpty()
  data: string
}
