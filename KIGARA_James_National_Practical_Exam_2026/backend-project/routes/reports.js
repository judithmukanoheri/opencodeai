const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/daily', authMiddleware, async (req, res) => {
  try {
    const { date } = req.query;
    const targetDate = date || new Date().toISOString().split('T')[0];
    const [transactions] = await db.query('SELECT * FROM stockTransactions WHERE transactionDate = ?', [targetDate]);
    const enriched = await enrichTransactions(transactions);
    const stockIn = enriched.filter(t => t.transactionType === 'In').reduce((sum, t) => sum + t.quantityMoved, 0);
    const stockOut = enriched.filter(t => t.transactionType === 'Out').reduce((sum, t) => sum + t.quantityMoved, 0);
    const [products] = await db.query('SELECT SUM(quantityInStock) AS total FROM products');
    const availableStock = products[0].total || 0;
    res.json({
      period: 'daily', date: targetDate,
      transactions: enriched, count: enriched.length,
      stockIn, stockOut, availableStock
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/weekly', authMiddleware, async (req, res) => {
  try {
    const { date } = req.query;
    const refDate = date ? new Date(date) : new Date();
    const dayOfWeek = refDate.getDay();
    const monday = new Date(refDate);
    monday.setDate(refDate.getDate() - ((dayOfWeek + 6) % 7));
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const startStr = monday.toISOString().split('T')[0];
    const endStr = sunday.toISOString().split('T')[0];
    const [transactions] = await db.query(
      'SELECT * FROM stockTransactions WHERE transactionDate >= ? AND transactionDate <= ?',
      [startStr, endStr]
    );
    const enriched = await enrichTransactions(transactions);
    const stockIn = enriched.filter(t => t.transactionType === 'In').reduce((sum, t) => sum + t.quantityMoved, 0);
    const stockOut = enriched.filter(t => t.transactionType === 'Out').reduce((sum, t) => sum + t.quantityMoved, 0);
    const [products] = await db.query('SELECT SUM(quantityInStock) AS total FROM products');
    const availableStock = products[0].total || 0;
    const byDay = {};
    enriched.forEach(t => {
      if (!byDay[t.transactionDate]) byDay[t.transactionDate] = { transactions: [], stockIn: 0, stockOut: 0 };
      byDay[t.transactionDate].transactions.push(t);
      if (t.transactionType === 'In') byDay[t.transactionDate].stockIn += t.quantityMoved;
      if (t.transactionType === 'Out') byDay[t.transactionDate].stockOut += t.quantityMoved;
    });
    res.json({
      period: 'weekly', weekStart: startStr, weekEnd: endStr,
      transactions: enriched, count: enriched.length,
      stockIn, stockOut, availableStock, byDay
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/monthly', authMiddleware, async (req, res) => {
  try {
    const { month, year } = req.query;
    const now = new Date();
    const targetMonth = month != null ? parseInt(month) : now.getMonth() + 1;
    const targetYear = year || now.getFullYear();
    const monthStr = `${targetYear}-${String(targetMonth).padStart(2, '0')}`;
    const [transactions] = await db.query(
      'SELECT * FROM stockTransactions WHERE transactionDate LIKE ?',
      [`${monthStr}%`]
    );
    const enriched = await enrichTransactions(transactions);
    const stockIn = enriched.filter(t => t.transactionType === 'In').reduce((sum, t) => sum + t.quantityMoved, 0);
    const stockOut = enriched.filter(t => t.transactionType === 'Out').reduce((sum, t) => sum + t.quantityMoved, 0);
    const [products] = await db.query('SELECT SUM(quantityInStock) AS total FROM products');
    const availableStock = products[0].total || 0;
    const byDay = {};
    enriched.forEach(t => {
      if (!byDay[t.transactionDate]) byDay[t.transactionDate] = { transactions: [], stockIn: 0, stockOut: 0 };
      byDay[t.transactionDate].transactions.push(t);
      if (t.transactionType === 'In') byDay[t.transactionDate].stockIn += t.quantityMoved;
      if (t.transactionType === 'Out') byDay[t.transactionDate].stockOut += t.quantityMoved;
    });
    res.json({
      period: 'monthly', month: monthStr,
      transactions: enriched, count: enriched.length,
      stockIn, stockOut, availableStock, byDay
    });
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
