import { ApiProperty } from '@nestjs/swagger'
import { Column, DataType, Model, Table } from 'sequelize-typescript'
import { Level } from '../common/enums/level.enums.js'

@Table({ tableName: 'courses' })
export class Course extends Model {
  @ApiProperty({ type: String, format: 'uuid' })
  @Column({ type: DataType.UUID, primaryKey: true, defaultValue: DataType.UUIDV4 })
  declare id: string

  @ApiProperty({ type: String })
  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string

  @ApiProperty({ type: String })
  @Column({ type: DataType.STRING, allowNull: false })
  declare description: string

  @ApiProperty({ enum: Level })
  @Column({ type: DataType.ENUM(...Object.values(Level)), allowNull: false })
  declare level: Level

  @ApiProperty({ type: String, format: 'uuid' })
  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'categories' },
  })
  declare category_id: string

  @ApiProperty({ type: String, format: 'uuid', nullable: true })
  @Column({
    type: DataType.UUID,
    allowNull: true,
    references: { model: 'users' },
    onDelete: 'SET NULL',
  })
  declare author_id: string | null

  @ApiProperty({ type: Boolean })
  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  declare is_published: boolean

  @ApiProperty({ type: Date })
  declare createdAt: Date

  @ApiProperty({ type: Date })
  declare updatedAt: Date
}
