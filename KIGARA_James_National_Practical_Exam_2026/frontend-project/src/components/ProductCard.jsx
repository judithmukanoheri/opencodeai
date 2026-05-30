import { useState } from 'react';

function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);
  const image = imgError ? '/images/product-placeholder.svg' : (product.image || '/images/product-placeholder.svg');
  const name = product.productName || product.name;
  const price = product.unitPrice ?? product.price;
  const stock = product.quantityInStock ?? product.stock;
  const soldOut = stock === 0;

  return (
    <div className="group">
      <div className="relative overflow-hidden bg-gray-100 rounded-lg mb-3">
        <img
          src={image}
          alt={name}
          onError={() => setImgError(true)}
          className="w-full h-72 object-cover group-hover:scale-105 transition duration-700"
        />
        {soldOut && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-900 text-xs font-bold px-4 py-1.5 rounded uppercase tracking-wider">Sold out</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button className="bg-white text-gray-900 text-xs font-medium px-4 py-2 rounded-full hover:bg-gray-900 hover:text-white transition shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300">
            Add to cart
          </button>
          <button className="bg-white text-gray-600 p-2 rounded-full hover:bg-gray-900 hover:text-white transition shadow-lg transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
        </div>
      </div>
      <h3 className="text-sm font-medium text-gray-900 group-hover:text-gray-600 transition line-clamp-1">{name}</h3>
      <div className="mt-1 flex items-center gap-2">
        <span className="text-sm font-bold text-gray-900">${Number(price).toFixed(2)}</span>
      </div>
    </div>
  );
}

export default ProductCard;
