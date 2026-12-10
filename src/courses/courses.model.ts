import { Column, DataType, Model, Table } from 'sequelize-typescript'
import { Level } from '../common/enums/level.enums.js'

@Table({ tableName: 'courses' })
export class Course extends Model {
  @Column({ type: DataType.UUID, primaryKey: true, defaultValue: DataType.UUIDV4 })
  declare id: string

  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string

  @Column({ type: DataType.STRING, allowNull: false })
  declare description: string

  @Column({ type: DataType.ENUM(...Object.values(Level)), allowNull: false })
  declare level: Level

  @Column({
    type: DataType.UUID,
    allowNull: false,
    references: { model: 'categories' },
  })
  declare category_id: string
}
