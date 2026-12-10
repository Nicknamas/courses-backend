import { Column, DataType, Model, Table } from 'sequelize-typescript'

@Table({ tableName: 'categories' })
export class Category extends Model {
  @Column({ type: DataType.UUID, primaryKey: true, defaultValue: DataType.UUIDV4 })
  declare id: string

  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string
}
