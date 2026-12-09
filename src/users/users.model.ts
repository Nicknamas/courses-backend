import { Model } from "sequelize-typescript";
import { Role } from "../common/enums/role.enums.js";
import { Column, DataType, Table } from "sequelize-typescript";

@Table({ tableName: 'users' })
export class User extends Model {
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4, primaryKey: true })
  declare id: string

  @Column({ type: DataType.STRING(255), allowNull: false, unique: true })
  declare username: string

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare password: string

  @Column({ type: DataType.ENUM(...Object.values(Role)), allowNull: false, defaultValue: Role.USER })
  declare role: Role

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare firstName: string

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare lastName: string

  @Column({ type: DataType.STRING(255) })
  declare patronymic: string | null
}
