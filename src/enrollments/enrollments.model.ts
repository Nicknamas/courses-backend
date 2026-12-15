import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'enrollments' })
export class Enrollment extends Model {
  @Column({ type: DataType.UUID, primaryKey: true, defaultValue: DataType.UUIDV4 })
  declare id: string

  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'cohorts' },
  })
  declare cohort_id: string

  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'users' },
  })
  declare learner_id: string
}
