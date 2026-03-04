const mysql = require('mysql2/promise');

async function getConnection() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'smartcarcare',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  });
  return connection;
}

module.exports = getConnection;
