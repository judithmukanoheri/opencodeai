import { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="bg-gray-900 text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <span>Free shipping on orders over $50</span>
          <div className="hidden sm:flex items-center gap-4">
            <Link to="/about" className="hover:text-gray-300">About</Link>
            <Link to="/contact" className="hover:text-gray-300">Contact</Link>
            <Link to="/login" className="hover:text-gray-300">Login</Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button className="md:hidden text-gray-600" onClick={() => setMobileMenu(!mobileMenu)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenu ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>

          <Link to="/" className="text-2xl font-bold text-gray-900 tracking-tight">Shopify<span className="text-gray-400">Store</span></Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 pb-1">Home</Link>
            <Link to="/shop" className="text-sm font-medium text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 pb-1">Shop</Link>
            <div className="relative group">
              <button className="text-sm font-medium text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 pb-1 flex items-center gap-1">
                Categories
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-2">
                  <Link to="/shop" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900">Burgers</Link>
                  <Link to="/shop" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900">Pizza</Link>
                  <Link to="/shop" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900">Rice</Link>
                  <Link to="/shop" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900">Chicken</Link>
                  <Link to="/shop" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900">Drinks</Link>
                </div>
              </div>
            </div>
            <Link to="/about" className="text-sm font-medium text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 pb-1">About</Link>
            <Link to="/contact" className="text-sm font-medium text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 pb-1">Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => setSearchOpen(!searchOpen)} className="text-gray-600 hover:text-gray-900 p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <Link to="/login" className="hidden sm:block text-gray-600 hover:text-gray-900 p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
            <button className="relative text-gray-600 hover:text-gray-900 p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
            </button>
          </div>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="relative">
              <input type="text" placeholder="Search products..." className="w-full px-4 py-2.5 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none pr-10" />
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {mobileMenu && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            <Link to="/" className="block py-2 text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileMenu(false)}>Home</Link>
            <Link to="/shop" className="block py-2 text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileMenu(false)}>Shop</Link>
            <Link to="/about" className="block py-2 text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileMenu(false)}>About</Link>
            <Link to="/contact" className="block py-2 text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileMenu(false)}>Contact</Link>
            <Link to="/login" className="block py-2 text-sm text-gray-600 hover:text-gray-900" onClick={() => setMobileMenu(false)}>Login</Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
