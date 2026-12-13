import { ApiProperty } from "@nestjs/swagger"
import { IsEnum, IsNotEmpty, IsUUID } from "class-validator"
import { LessonStatus } from "../../common/enums/lesson-status.js"

export class CreateLessonProgressDto {
  @IsUUID()
  @IsNotEmpty()
  lesson_id: string

  @IsUUID()
  @IsNotEmpty()
  user_id: string

  @ApiProperty({ enum: LessonStatus })
  @IsEnum(LessonStatus)
  status: LessonStatus
}
