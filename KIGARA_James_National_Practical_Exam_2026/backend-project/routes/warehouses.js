const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { warehouseCode, warehouseName, warehouseLocation } = req.body;
    if (!warehouseCode || !warehouseName || !warehouseLocation) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const [existing] = await db.query('SELECT id FROM warehouses WHERE warehouseCode = ?', [warehouseCode]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Warehouse code already exists' });
    }
    const [result] = await db.query(
      'INSERT INTO warehouses (warehouseCode, warehouseName, warehouseLocation) VALUES (?, ?, ?)',
      [warehouseCode, warehouseName, warehouseLocation]
    );
    const [rows] = await db.query('SELECT * FROM warehouses WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM warehouses ORDER BY warehouseCode ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM warehouses WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Warehouse not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
