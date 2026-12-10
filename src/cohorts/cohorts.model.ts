import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'cohorts' })
export class Cohort extends Model {
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4, primaryKey: true })
  declare id: string

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare number: number

  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'courses' },
    onDelete: 'CASCADE'
  })
  declare course_id: string

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare capacity: number

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare enrolled: number

  @Column({ type: DataType.DATE, allowNull: false })
  declare start_date: Date

  @Column({ type: DataType.DATE, allowNull: false })
  declare end_date: Date

  @Column({ 
    type: DataType.UUID, 
    allowNull: false, 
    references: { model: 'users' },
  })
  declare mentor_id: string
}
