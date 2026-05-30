import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import ProductCard from './ProductCard';
import api from '../api/axios';

function Shop() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop</h1>
          <p className="text-gray-500">Browse all our products</p>
        </div>
      </section>
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.length === 0 ? (
              <p className="text-gray-500 col-span-full text-center py-12">No products available yet.</p>
            ) : (
              products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Shop;
