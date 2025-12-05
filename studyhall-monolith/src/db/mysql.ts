import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { config } from '../config';

dotenv.config();

export const pool = mysql.createPool({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.name,
  port: config.db.port,
  waitForConnections: true,
  connectionLimit: 10,
});
