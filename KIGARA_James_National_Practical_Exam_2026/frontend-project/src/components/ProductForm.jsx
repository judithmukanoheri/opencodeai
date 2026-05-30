import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

function ProductForm() {
  const [form, setForm] = useState({
    productCode: '', productName: '', category: '',
    quantityInStock: '', unitPrice: '', supplierName: '',
    dateReceived: new Date().toISOString().split('T')[0],
    image: ''
  });
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { fetchProducts(); }, []);

  const generateUnsplashUrl = useCallback((query) => {
    if (!query.trim()) return '';
    return `https://placehold.co/400x500/e2e8f0/1e293b?text=${encodeURIComponent(query.trim())}`;
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      setError('Failed to fetch products');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGenerateImage = () => {
    const query = form.productName || form.category;
    if (query) {
      setForm({ ...form, image: generateUnsplashUrl(query) });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await api.post('/products', {
        ...form,
        quantityInStock: Number(form.quantityInStock),
        unitPrice: Number(form.unitPrice)
      });
      setMessage('Product added successfully!');
      setForm({
        productCode: '', productName: '', category: '',
        quantityInStock: '', unitPrice: '', supplierName: '',
        dateReceived: new Date().toISOString().split('T')[0],
        image: ''
      });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add product');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Products</h2>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Add New Product</h3>
        {message && <div className="bg-green-50 border border-green-200 text-green-600 text-sm px-4 py-3 rounded mb-4">{message}</div>}
        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Code *</label>
            <input type="text" name="productCode" value={form.productCode} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
            <input type="text" name="productName" value={form.productName} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <input type="text" name="category" value={form.category} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Quantity In Stock *</label>
            <input type="number" name="quantityInStock" value={form.quantityInStock} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required min="0" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Unit Price *</label>
            <input type="number" step="0.01" name="unitPrice" value={form.unitPrice} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required min="0" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Supplier Name *</label>
            <input type="text" name="supplierName" value={form.supplierName} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Received *</label>
            <input type="date" name="dateReceived" value={form.dateReceived} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <div className="flex gap-2">
              <input type="text" name="image" value={form.image} onChange={handleChange}
                className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none" placeholder="https://placehold.co/400x500/e2e8f0/1e293b?text=Burger" />
              <button type="button" onClick={handleGenerateImage}
                className="px-3 py-2 bg-gray-100 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-200 transition whitespace-nowrap">
                Unsplash
              </button>
            </div>
            {form.image && (
              <img src={form.image} alt="preview" className="mt-2 w-16 h-20 object-cover rounded border border-gray-200"
                onError={(e) => { e.target.src = '/images/product-placeholder.svg' }} />
            )}
          </div>
          <div className="flex items-end">
            <button type="submit" className="bg-gray-900 text-white px-5 py-2 rounded text-sm font-medium hover:bg-gray-800 transition">
              Add Product
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">Product List</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Code</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Supplier</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.length === 0 ? (
                <tr><td colSpan="8" className="px-6 py-8 text-center text-sm text-gray-500">No products found</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <img src={p.image || '/images/product-placeholder.svg'} alt={p.productName} className="w-12 h-14 object-cover rounded" />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{p.productCode}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{p.productName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{p.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{p.quantityInStock}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">${Number(p.unitPrice).toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{p.supplierName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{p.dateReceived}</td>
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

export default ProductForm;
