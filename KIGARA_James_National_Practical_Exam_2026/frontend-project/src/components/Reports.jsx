import { useState, useEffect } from 'react';
import api from '../api/axios';

function Reports() {
  const [reportType, setReportType] = useState('daily');
  const [reportData, setReportData] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReport();
    fetchProducts();
  }, [reportType]);

  const fetchReport = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/reports/${reportType}`);
      setReportData(res.data);
    } catch (err) {
      setError('Failed to fetch report');
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch {
    }
  };

  const getTitle = () => {
    switch (reportType) {
      case 'daily': return 'Daily Stock Report';
      case 'weekly': return 'Weekly Stock Report';
      case 'monthly': return 'Monthly Stock Report';
      default: return 'Report';
    }
  };

  const getPeriodLabel = () => {
    if (!reportData) return '';
    switch (reportType) {
      case 'daily': return `Date: ${reportData.date}`;
      case 'weekly': return `${reportData.weekStart} to ${reportData.weekEnd}`;
      case 'monthly': return `Month: ${reportData.month}`;
      default: return '';
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Reports</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-gray-500">Stock In</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {reportData ? reportData.stockIn : '0'}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-gray-500">Stock Out</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {reportData ? reportData.stockOut : '0'}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-sm font-medium text-gray-500">Available Stock</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {reportData ? reportData.availableStock : '0'}
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg mb-8">
        <div className="px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-base font-semibold text-gray-900">{getTitle()}</h3>
          <div className="flex gap-2">
            {['daily', 'weekly', 'monthly'].map((type) => (
              <button
                key={type}
                onClick={() => setReportType(type)}
                className={`px-4 py-1.5 rounded text-sm font-medium transition ${
                  reportType === type
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded mb-4">{error}</div>}

        <div className="p-6">
          {loading ? (
            <div className="text-center py-10 text-sm text-gray-500">Loading report...</div>
          ) : reportData ? (
            <>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                <p className="text-sm text-gray-500">{getPeriodLabel()}</p>
                <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {reportData.count || 0} transactions
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Warehouse</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Qty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {(!reportData.transactions || reportData.transactions.length === 0) ? (
                      <tr><td colSpan="5" className="px-4 py-8 text-center text-sm text-gray-500">No transactions found for this period</td></tr>
                    ) : (
                      reportData.transactions.map((t) => (
                        <tr key={t._id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-900">{t.transactionDate}</td>
                          <td className="px-4 py-3 text-sm text-gray-900">{t.productName}</td>
                          <td className="px-4 py-3 text-sm text-gray-500">{t.warehouseName}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${t.transactionType === 'In' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {t.transactionType === 'In' ? 'Stock In' : 'Stock Out'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 font-medium">{t.quantityMoved}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {reportData.byDay && reportType !== 'daily' && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Daily Breakdown</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {Object.entries(reportData.byDay).map(([date, data]) => (
                      <div key={date} className="bg-gray-50 border border-gray-200 rounded p-3 text-center">
                        <p className="text-xs text-gray-500 mb-1">{date}</p>
                        <p className="text-sm font-semibold text-green-600">+{data.stockIn}</p>
                        <p className="text-sm font-semibold text-red-600">-{data.stockOut}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">Stock by Product</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Code</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-8 text-center text-sm text-gray-500">No products found</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{p.productCode}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{p.productName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{p.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{p.quantityInStock}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">${Number(p.unitPrice).toFixed(2)}</td>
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

export default Reports;
