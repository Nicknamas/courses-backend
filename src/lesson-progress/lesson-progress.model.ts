import { Column, DataType, Model, Table } from "sequelize-typescript"
import { LessonStatus } from "../common/enums/lesson-status.enum.js";

@Table({ tableName: 'lesson_progress' })
export class LessonProgress extends Model {
  @Column({ type: DataType.UUID, primaryKey: true, defaultValue: DataType.UUIDV4 })
  declare id: string

  @Column({ 
    type: DataType.UUID,
    allowNull: false,
    references: {
      model: 'lessons',
    }
  })
  declare lesson_id: string

  @Column({ 
    type: DataType.UUID,
    allowNull: false,
    references: {
      model: 'users',
    }
  })
  declare user_id: string

  @Column({
    type: DataType.ENUM(...Object.values(LessonStatus)),
    allowNull: false,
  })
  declare status: LessonStatus
}
