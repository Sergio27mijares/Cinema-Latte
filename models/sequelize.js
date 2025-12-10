import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const storage = process.env.SQLITE_STORAGE || './database.sqlite';

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage
});