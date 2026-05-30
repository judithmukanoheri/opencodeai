import { useState, useEffect } from 'react';
import api from '../api/axios';

function WarehouseForm() {
  const [form, setForm] = useState({ warehouseCode: '', warehouseName: '', warehouseLocation: '' });
  const [warehouses, setWarehouses] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { fetchWarehouses(); }, []);

  const fetchWarehouses = async () => {
    try {
      const res = await api.get('/warehouses');
      setWarehouses(res.data);
    } catch (err) {
      setError('Failed to fetch warehouses');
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
      await api.post('/warehouses', form);
      setMessage('Warehouse added successfully!');
      setForm({ warehouseCode: '', warehouseName: '', warehouseLocation: '' });
      fetchWarehouses();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add warehouse');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Warehouses</h2>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Add New Warehouse</h3>
        {message && <div className="bg-green-50 border border-green-200 text-green-600 text-sm px-4 py-3 rounded mb-4">{message}</div>}
        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse Code *</label>
            <input type="text" name="warehouseCode" value={form.warehouseCode} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse Name *</label>
            <input type="text" name="warehouseName" value={form.warehouseName} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
            <input type="text" name="warehouseLocation" value={form.warehouseLocation} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div className="flex items-end">
            <button type="submit" className="bg-gray-900 text-white px-5 py-2 rounded text-sm font-medium hover:bg-gray-800 transition">
              Add Warehouse
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">Warehouse List</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Code</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {warehouses.length === 0 ? (
                <tr><td colSpan="3" className="px-6 py-8 text-center text-sm text-gray-500">No warehouses found</td></tr>
              ) : (
                warehouses.map((w) => (
                  <tr key={w._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{w.warehouseCode}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{w.warehouseName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{w.warehouseLocation}</td>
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

export default WarehouseForm;
