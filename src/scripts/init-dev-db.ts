import { NestFactory } from '@nestjs/core';
import bcrypt from 'bcryptjs';
import { col, Op, QueryTypes } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { AppModule } from '../app.module.js';
import { Category } from '../categories/categories.model.js';
import { Cohort } from '../cohorts/cohorts.model.js';
import { Level } from '../common/enums/level.enums.js';
import { Role } from '../common/enums/role.enums.js';
import { Course } from '../courses/courses.model.js';
import { Lesson } from '../lessons/lessons.model.js';
import { User } from '../users/users.model.js';

const app = await NestFactory.createApplicationContext(AppModule);

try {
  const sequelize = app.get(Sequelize);
  const constraint = 'cohorts_enrolled_lte_capacity';
  const constraints = await sequelize.query(
    `SELECT 1 FROM information_schema.table_constraints
     WHERE table_schema = current_schema() AND table_name = 'cohorts'
       AND constraint_name = :constraint`,
    { replacements: { constraint }, type: QueryTypes.SELECT },
  );
  if (constraints.length === 0) {
    await sequelize.getQueryInterface().addConstraint('cohorts', {
      name: constraint,
      type: 'check',
      fields: ['enrolled', 'capacity'],
      where: { enrolled: { [Op.lte]: col('capacity') } },
    });
  }

  const password = await bcrypt.hash('DevPassword123!', 10);

  await sequelize.transaction(async (transaction) => {
    const [author] = await User.findOrCreate({
      where: { username: 'author@example.test' },
      defaults: { password, role: Role.AUTHOR, firstName: 'Анна', lastName: 'Авторова' },
      transaction,
    });
    await User.findOrCreate({
      where: { username: 'learner@example.test' },
      defaults: { password, role: Role.USER, firstName: 'Иван', lastName: 'Учеников' },
      transaction,
    });

    const [category] = await Category.findOrCreate({
      where: { name: 'Веб-разработка' },
      transaction,
    });
    const [course] = await Course.findOrCreate({
      where: { title: 'Основы веб-разработки', author_id: author.id },
      defaults: {
        description: 'Создадим первую страницу на HTML, CSS и JavaScript.',
        category_id: category.id,
        level: Level.JUNIOR,
        is_published: true,
      },
      transaction,
    });
    const [cohort] = await Cohort.findOrCreate({
      where: { course_id: course.id, number: 1 },
      defaults: {
        mentor_id: author.id,
        capacity: 10,
        is_published: true,
        start_date: new Date('2027-01-11'),
        end_date: new Date('2027-01-17'),
      },
      transaction,
    });

    const lessons = [
      { day: 1, title: 'Структура HTML', data: '# Структура HTML\n\nСоздайте страницу с заголовком и абзацем.' },
      { day: 2, title: 'Стили CSS', data: '# Стили CSS\n\nПодключите таблицу стилей и добавьте отступы.' },
      { day: 3, title: 'События JavaScript', data: '# События JavaScript\n\nДобавьте кнопке обработчик `click`.' },
    ];
    for (const { day, title, data } of lessons) {
      await Lesson.findOrCreate({
        where: { cohort_id: cohort.id, day },
        defaults: { title, data },
        transaction,
      });
    }
  });
} finally {
  await app.close();
}
