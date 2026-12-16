import { ApiProperty } from '@nestjs/swagger';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
  tableName: 'enrollments',
  indexes: [{ unique: true, fields: ['learner_id', 'cohort_id'] }],
})
export class Enrollment extends Model {
  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: DataType.UUID, primaryKey: true, defaultValue: DataType.UUIDV4 })
  declare id: string

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'cohorts' },
  })
  declare cohort_id: string

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'users' },
  })
  declare learner_id: string

  @ApiProperty({ type: Date })
  declare createdAt: Date

  @ApiProperty({ type: Date })
  declare updatedAt: Date
}
