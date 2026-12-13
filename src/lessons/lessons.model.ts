import { ApiProperty, OmitType } from '@nestjs/swagger';
import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'lessons' })
export class Lesson extends Model {
  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4, primaryKey: true })
  declare id: string

  @ApiProperty({ type: String })
  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string

  @ApiProperty({ type: 'integer' })
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare day: number

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ 
    type: DataType.UUID, 
    allowNull: false,
    references: { model: 'cohorts' },
    onDelete: 'CASCADE',
  })
  declare cohort_id: string

  @ApiProperty({ type: String })
  @Column({ type: DataType.TEXT, allowNull: false })
  declare data: string

  @ApiProperty({ type: Date })
  declare createdAt: Date

  @ApiProperty({ type: Date })
  declare updatedAt: Date
}

export class LessonSummary extends OmitType(Lesson, ['data'] as const) {}
