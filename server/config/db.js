const mysql = require('mysql2');

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASS = process.env.DB_PASS || '';
const DB_NAME = process.env.DB_NAME || 'smartcarcare';
const DB_PORT = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306;

const db = mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASS,
    database: DB_NAME,
    port: DB_PORT,
});

db.connect((err) => {
    if (err) {
        console.error('MySQL connection failed:', err.message || err);
        console.error('Continuing without DB connection — API routes will error until DB is available.');
        // Do not throw here so the server can start in environments without a local DB
        return;
    }
    console.log('MySQL Connected');
});

module.exports = db;