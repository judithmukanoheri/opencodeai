const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;
    if (!transactionDate || quantityMoved == null || !transactionType || !productCode || !warehouseCode) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const [p] = await db.query('SELECT id FROM products WHERE productCode = ?', [productCode]);
    if (p.length === 0) return res.status(400).json({ error: 'Product not found' });
    const [w] = await db.query('SELECT id FROM warehouses WHERE warehouseCode = ?', [warehouseCode]);
    if (w.length === 0) return res.status(400).json({ error: 'Warehouse not found' });
    const [result] = await db.query(
      'INSERT INTO stockTransactions (transactionDate, quantityMoved, transactionType, productCode, warehouseCode) VALUES (?, ?, ?, ?, ?)',
      [transactionDate, Number(quantityMoved), transactionType, productCode, warehouseCode]
    );
    const [rows] = await db.query('SELECT * FROM stockTransactions WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const [transactions] = await db.query('SELECT * FROM stockTransactions ORDER BY transactionDate DESC');
    const enriched = await enrichTransactions(transactions);
    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM stockTransactions WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Transaction not found' });
    const enriched = await enrichTransactions(rows);
    res.json(enriched[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;
    const [existing] = await db.query('SELECT id FROM stockTransactions WHERE id = ?', [req.params.id]);
    if (existing.length === 0) return res.status(404).json({ error: 'Transaction not found' });
    const updates = [];
    const params = [];
    if (transactionDate) { updates.push('transactionDate = ?'); params.push(transactionDate); }
    if (quantityMoved != null) { updates.push('quantityMoved = ?'); params.push(Number(quantityMoved)); }
    if (transactionType) { updates.push('transactionType = ?'); params.push(transactionType); }
    if (productCode) {
      const [p] = await db.query('SELECT id FROM products WHERE productCode = ?', [productCode]);
      if (p.length === 0) return res.status(400).json({ error: 'Product not found' });
      updates.push('productCode = ?'); params.push(productCode);
    }
    if (warehouseCode) {
      const [w] = await db.query('SELECT id FROM warehouses WHERE warehouseCode = ?', [warehouseCode]);
      if (w.length === 0) return res.status(400).json({ error: 'Warehouse not found' });
      updates.push('warehouseCode = ?'); params.push(warehouseCode);
    }
    if (updates.length > 0) {
      params.push(req.params.id);
      await db.query(`UPDATE stockTransactions SET ${updates.join(', ')} WHERE id = ?`, params);
    }
    const [rows] = await db.query('SELECT * FROM stockTransactions WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM stockTransactions WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Transaction not found' });
    res.json({ message: 'Transaction deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function enrichTransactions(transactions) {
  const result = [];
  for (const t of transactions) {
    let productName = 'Unknown', warehouseName = 'Unknown';
    const [p] = await db.query('SELECT productName FROM products WHERE productCode = ?', [t.productCode]);
    if (p.length > 0) productName = p[0].productName;
    const [w] = await db.query('SELECT warehouseName FROM warehouses WHERE warehouseCode = ?', [t.warehouseCode]);
    if (w.length > 0) warehouseName = w[0].warehouseName;
    result.push({ ...t, productName, warehouseName });
  }
  return result;
}

module.exports = router;
