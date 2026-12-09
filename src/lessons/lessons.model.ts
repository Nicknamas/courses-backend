import { Column, DataType, Model, Table } from "sequelize-typescript";
import { Cohort } from "../cohorts/cohorts.model.js";

@Table({ tableName: 'lessons' })
export class Lesson extends Model {
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4, primaryKey: true })
  declare id: string  

  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare day: number

  @Column({ 
    type: DataType.UUID, 
    allowNull: false,
    references: {
      model: Cohort,
    }
  })
  declare cohort_id: string

  @Column({ type: DataType.STRING, allowNull: false })
  declare data: string
}
