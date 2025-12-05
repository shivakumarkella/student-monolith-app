// import dotenv from 'dotenv';
// dotenv.config();

// export const config = {
//   port: Number(process.env.PORT) || 3000,
//   db: {
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     name: process.env.DB_NAME,
//     port: Number(process.env.DB_PORT) || 3306
//   }
// };


import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

const envFile = (() => {
  const env = process.env.NODE_ENV || 'development';
  const candidate = path.resolve(process.cwd(), `.env.${env}`);
  if (fs.existsSync(candidate)) {
    dotenv.config({ path: candidate });
  } else {
    dotenv.config(); // fallback to .env
  }
})();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306
  }
};
