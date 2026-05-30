const mysql = require('mysql2/promise');

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sms_db',
  waitForConnections: true,
  connectionLimit: 10,
};

const pool = mysql.createPool(config);

module.exports = pool;
module.exports.config = config;
