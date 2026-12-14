import { ApiProperty } from '@nestjs/swagger';
import { Column, DataType, Model, Table } from "sequelize-typescript"
import { LessonStatus } from "../common/enums/lesson-status.enum.js";

@Table({ tableName: 'lesson_progress' })
export class LessonProgress extends Model {
  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: DataType.UUID, primaryKey: true, defaultValue: DataType.UUIDV4 })
  declare id: string

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ 
    type: DataType.UUID,
    allowNull: false,
    references: {
      model: 'lessons',
    },
    onDelete: 'CASCADE',
  })
  declare lesson_id: string

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ 
    type: DataType.UUID,
    allowNull: false,
    references: {
      model: 'users',
    }
  })
  declare user_id: string

  @ApiProperty({ enum: LessonStatus })
  @Column({
    type: DataType.ENUM(...Object.values(LessonStatus)),
    allowNull: false,
  })
  declare status: LessonStatus

  @ApiProperty({ type: Date })
  declare createdAt: Date

  @ApiProperty({ type: Date })
  declare updatedAt: Date
}
