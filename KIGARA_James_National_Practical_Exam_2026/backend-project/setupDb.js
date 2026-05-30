const mysql = require('mysql2/promise');
const { config } = require('./db');

async function setupDatabase() {

  const conn = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
  });

  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${config.database}\``
  );

  await conn.query(
    `USE \`${config.database}\``
  );

  await conn.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      resetToken VARCHAR(500) NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('✓ users table created');

  await conn.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      productCode VARCHAR(50) NOT NULL UNIQUE,
      productName VARCHAR(200) NOT NULL,
      category VARCHAR(100) NOT NULL,
      quantityInStock INT NOT NULL DEFAULT 0,
      unitPrice DECIMAL(10,2) NOT NULL,
      supplierName VARCHAR(200) NOT NULL,
      dateReceived DATE NOT NULL,
      image VARCHAR(500) DEFAULT '/images/product-placeholder.svg'
    )
  `);
  console.log('✓ products table created');

  try {
    await conn.query(`ALTER TABLE products ADD COLUMN image VARCHAR(500) DEFAULT '/images/product-placeholder.svg'`);
    console.log('✓ image column added to products');
  } catch (_) { }

  await conn.query(`
    CREATE TABLE IF NOT EXISTS warehouses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      warehouseCode VARCHAR(50) NOT NULL UNIQUE,
      warehouseName VARCHAR(200) NOT NULL,
      warehouseLocation VARCHAR(200) NOT NULL
    )
  `);
  console.log('✓ warehouses table created');

  await conn.query(`
    CREATE TABLE IF NOT EXISTS stockTransactions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      transactionDate DATE NOT NULL,
      quantityMoved INT NOT NULL,
      transactionType VARCHAR(10) NOT NULL,
      productCode VARCHAR(50) NOT NULL,
      warehouseCode VARCHAR(50) NOT NULL
    )
  `);
  console.log('✓ stockTransactions table created');

  console.log('\nAll database tables created successfully');
  await conn.end();
}

setupDatabase().catch((err) => {
  console.error(
    'Failed to setup database:',
    err.message
  );
  process.exit(1);
});
