import { NestFactory } from '@nestjs/core';
import { col, Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { AppModule } from '../app.module.js';

const app = await NestFactory.createApplicationContext(AppModule);

try {
  const sequelize = app.get(Sequelize);
  await sequelize.getQueryInterface().addConstraint('cohorts', {
    name: 'cohorts_enrolled_lte_capacity',
    type: 'check',
    fields: ['enrolled', 'capacity'],
    where: { enrolled: { [Op.lte]: col('capacity') } },
  });
} finally {
  await app.close();
}
