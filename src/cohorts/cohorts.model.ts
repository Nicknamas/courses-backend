import { ApiProperty } from '@nestjs/swagger';
import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'cohorts' })
export class Cohort extends Model {
  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4, primaryKey: true })
  declare id: string

  @ApiProperty({ type: 'integer' })
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare number: number

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'courses' },
    onDelete: 'CASCADE'
  })
  declare course_id: string

  @ApiProperty({ type: Boolean })
  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  declare is_published: boolean

  @ApiProperty({ type: 'integer' })
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare capacity: number

  @ApiProperty({ type: 'integer' })
  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  declare enrolled: number

  @ApiProperty({ type: Date })
  @Column({ type: DataType.DATE, allowNull: false })
  declare start_date: Date

  @ApiProperty({ type: Date })
  @Column({ type: DataType.DATE, allowNull: false })
  declare end_date: Date

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ 
    type: DataType.UUID, 
    allowNull: false, 
    references: { model: 'users' },
  })
  declare mentor_id: string

  @ApiProperty({ type: Date })
  declare createdAt: Date

  @ApiProperty({ type: Date })
  declare updatedAt: Date
}
