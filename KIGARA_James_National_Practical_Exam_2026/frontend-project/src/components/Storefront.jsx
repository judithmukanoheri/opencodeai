import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ProductCard from './ProductCard';
import VideoBackground from './VideoBackground';
import api from '../api/axios';

const categories = [
  { name: 'Burgers', image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Burgers', video: 'burger', count: '12 items' },
  { name: 'Pizza', image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Pizza', video: 'pizza', count: '8 items' },
  { name: 'Rice', image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Rice', video: 'rice', count: '10 items' },
  { name: 'Chicken', image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Chicken', video: 'chicken', count: '15 items' },
  { name: 'Drinks', image: 'https://placehold.co/600x400/e2e8f0/1e293b?text=Drinks', video: 'food', count: '20 items' },
];

const testimonials = [
  { name: 'Sarah M.', role: 'Regular Customer', text: 'The food quality is amazing! Fresh ingredients and fast delivery. Highly recommend the burgers.' },
  { name: 'John D.', role: 'Food Blogger', text: 'Best pizza in town. The crust is perfectly crispy and the toppings are always fresh.' },
  { name: 'Emily R.', role: 'Verified Buyer', text: 'I love the variety of options. Great prices and even better taste. My go-to for family dinners.' },
];

const brands = ['Brand 1', 'Brand 2', 'Brand 3', 'Brand 4', 'Brand 5', 'Brand 6'];

function Storefront() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products')
      .then(res => setProducts(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <VideoBackground
        category="food"
        fallbackImage="https://placehold.co/1600x600/1e293b/ffffff?text=Delicious+Food"
        className="h-[500px] md:h-[600px]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/30 z-10" />
        <div className="relative z-20 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl">
              <span className="inline-block bg-white/10 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-4">New Arrivals</span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">Fresh Food<br />Delivered Daily</h1>
              <p className="text-lg text-gray-300 mb-8">Discover our curated selection of premium food products. From juicy burgers to authentic pizza, we've got you covered.</p>
              <div className="flex items-center gap-4">
                <Link to="/shop" className="inline-block bg-white text-gray-900 px-8 py-3.5 text-sm font-bold rounded hover:bg-gray-100 transition shadow-lg">
                  Shop Now
                </Link>
                <Link to="/about" className="inline-block border-2 border-white/30 text-white px-8 py-3.5 text-sm font-bold rounded hover:bg-white/10 transition">
                  Learn More
                </Link>
              </div>
              <div className="flex items-center gap-8 mt-10">
                <div><span className="text-2xl font-bold text-white">500+</span><p className="text-xs text-gray-400">Products</p></div>
                <div><span className="text-2xl font-bold text-white">50K+</span><p className="text-xs text-gray-400">Customers</p></div>
                <div><span className="text-2xl font-bold text-white">4.8</span><p className="text-xs text-gray-400">Rating</p></div>
              </div>
            </div>
          </div>
        </div>
      </VideoBackground>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Shop by Category</h2>
            <p className="text-gray-500">Find exactly what you're craving</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link key={cat.name} to="/shop" className="group relative overflow-hidden rounded-xl h-48">
                <VideoBackground
                  category={cat.video}
                  fallbackImage={cat.image}
                  className="absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                  <h3 className="text-white font-bold text-lg">{cat.name}</h3>
                  <p className="text-gray-300 text-xs">{cat.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-500 mt-1">Hand-picked just for you</p>
            </div>
            <Link to="/shop" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-gray-600 transition border-b-2 border-gray-900 pb-0.5">
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/shop" className="inline-block bg-gray-900 text-white px-8 py-3 text-sm font-semibold rounded hover:bg-gray-800 transition">View All Products</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">What Our Customers Say</h2>
            <p className="text-gray-500">Real reviews from real people</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">{t.name[0]}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center opacity-50">
            {brands.map((b, i) => (
              <div key={i} className="text-gray-400 font-bold text-lg tracking-widest">{b}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Stay in the Loop</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Subscribe to our newsletter and be the first to know about new products, special offers, and exclusive deals.</p>
          <div className="max-w-md mx-auto flex">
            <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3.5 rounded-l text-sm text-gray-900 focus:ring-2 focus:ring-white outline-none" />
            <button className="px-6 py-3.5 bg-white text-gray-900 text-sm font-bold rounded-r hover:bg-gray-100 transition">Subscribe</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Storefront;
