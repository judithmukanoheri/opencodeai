import { useState, useEffect } from 'react';
import api from '../api/axios';

function TransactionForm() {
  const [form, setForm] = useState({
    transactionDate: new Date().toISOString().split('T')[0],
    quantityMoved: '', transactionType: 'In', productCode: '', warehouseCode: ''
  });
  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTransactions();
    fetchProducts();
    fetchWarehouses();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await api.get('/stock-transactions');
      setTransactions(res.data);
    } catch (err) {
      setError('Failed to fetch transactions');
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch {
    }
  };

  const fetchWarehouses = async () => {
    try {
      const res = await api.get('/warehouses');
      setWarehouses(res.data);
    } catch {
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await api.post('/stock-transactions', { ...form, quantityMoved: Number(form.quantityMoved) });
      setMessage('Transaction recorded successfully!');
      resetForm();
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to record transaction');
    }
  };

  const handleUpdate = async (id) => {
    setMessage('');
    setError('');
    try {
      await api.put(`/stock-transactions/${id}`, { ...form, quantityMoved: Number(form.quantityMoved) });
      setMessage('Transaction updated successfully!');
      setEditingId(null);
      resetForm();
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update transaction');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    setMessage('');
    setError('');
    try {
      await api.delete(`/stock-transactions/${id}`);
      setMessage('Transaction deleted successfully!');
      fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete transaction');
    }
  };

  const editTransaction = (t) => {
    setForm({
      transactionDate: t.transactionDate,
      quantityMoved: t.quantityMoved,
      transactionType: t.transactionType,
      productCode: t.productCode,
      warehouseCode: t.warehouseCode,
    });
    setEditingId(t._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setForm({
      transactionDate: new Date().toISOString().split('T')[0],
      quantityMoved: '', transactionType: 'In', productCode: '', warehouseCode: ''
    });
    setEditingId(null);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Transactions</h2>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          {editingId ? 'Update Transaction' : 'Record New Transaction'}
        </h3>
        {message && <div className="bg-green-50 border border-green-200 text-green-600 text-sm px-4 py-3 rounded mb-4">{message}</div>}
        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded mb-4">{error}</div>}
        <form onSubmit={(e) => { e.preventDefault(); editingId ? handleUpdate(editingId) : handleSubmit(e); }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Date *</label>
            <input type="date" name="transactionDate" value={form.transactionDate} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Quantity Moved *</label>
            <input type="number" name="quantityMoved" value={form.quantityMoved} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required min="0" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Type *</label>
            <select name="transactionType" value={form.transactionType} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none">
              <option value="In">Stock In</option>
              <option value="Out">Stock Out</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product *</label>
            <select name="productCode" value={form.productCode} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required>
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p._id} value={p.productCode}>
                  {p.productCode} - {p.productName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse *</label>
            <select name="warehouseCode" value={form.warehouseCode} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required>
              <option value="">Select Warehouse</option>
              {warehouses.map((w) => (
                <option key={w._id} value={w.warehouseCode}>
                  {w.warehouseCode} - {w.warehouseName}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button type="submit"
              className={`px-5 py-2 rounded text-sm font-medium text-white transition ${editingId ? 'bg-gray-700 hover:bg-gray-800' : 'bg-gray-900 hover:bg-gray-800'}`}>
              {editingId ? 'Update' : 'Record Transaction'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm}
                className="px-4 py-2 rounded text-sm font-medium bg-gray-200 text-gray-700 hover:bg-gray-300 transition">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">Transaction Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Warehouse</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Qty</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.length === 0 ? (
                <tr><td colSpan="6" className="px-6 py-8 text-center text-sm text-gray-500">No transactions found</td></tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{t.transactionDate}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{t.productName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{t.warehouseName}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${t.transactionType === 'In' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {t.transactionType === 'In' ? 'Stock In' : 'Stock Out'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{t.quantityMoved}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => editTransaction(t)}
                          className="text-xs font-medium text-gray-600 hover:text-gray-900 underline">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(t._id)}
                          className="text-xs font-medium text-red-500 hover:text-red-700 underline">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TransactionForm;
