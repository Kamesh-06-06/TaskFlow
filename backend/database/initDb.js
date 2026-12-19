import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const shouldSeed = process.argv.includes('--seed');

async function runSqlFile(connection, filename) {
  const filePath = path.join(__dirname, filename);
  const sql = fs.readFileSync(filePath, 'utf8');
  await connection.query(sql);
  console.log(`Executed ${filename} successfully.`);
}

async function initDatabase() {
  const host = process.env.DB_HOST || 'localhost';
  const port = Number(process.env.DB_PORT) || 3306;
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';

  let connection;
  try {
    connection = await mysql.createConnection({
      host,
      port,
      user,
      password,
      multipleStatements: true,
    });

    await runSqlFile(connection, 'schema.sql');

    if (shouldSeed) {
      await runSqlFile(connection, 'seed.sql');
    }

    console.log('Database setup complete.');
  } catch (err) {
    console.error('Database setup failed:', err.message || err.code || err);
    if (err.code === 'ECONNREFUSED') {
      console.error(
        'MySQL server is not running. On Windows, start the "MySQL80" service in Services (services.msc) or run `Start-Service MySQL80` in an Administrator PowerShell.'
      );
    } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error(
        'Invalid MySQL credentials. Check DB_USER and DB_PASSWORD in backend/.env.'
      );
    }
    process.exitCode = 1;
  } finally {
    await connection?.end();
  }
}

initDatabase();
