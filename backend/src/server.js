import dotenv from 'dotenv';
import app from './app.js';
import { testConnection } from './config/db.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await testConnection();
    console.log('Connected to MySQL database');
  } catch (err) {
    console.error('MySQL connection failed:', err.message);
    console.error('Verify DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME in backend/.env');
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`TaskFlow API server running on http://localhost:${PORT}`);
  });
}

startServer();
