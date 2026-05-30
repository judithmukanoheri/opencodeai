const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived, image } = req.body;
    if (!productCode || !productName || !category || quantityInStock == null || unitPrice == null || !supplierName || !dateReceived) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const [existing] = await db.query('SELECT id FROM products WHERE productCode = ?', [productCode]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Product code already exists' });
    }
    const [result] = await db.query(
      'INSERT INTO products (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [productCode, productName, category, Number(quantityInStock), Number(unitPrice), supplierName, dateReceived, image || '/images/product-placeholder.svg']
    );
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products ORDER BY productCode ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
