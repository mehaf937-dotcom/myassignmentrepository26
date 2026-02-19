
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Home as HomeIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const { cartCount } = useCart();

  return (
    <nav className="bg-teal-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">Artisan Hub</Link>
          
          <div className="flex items-center space-x-6">
            <Link to="/" className="hover:text-teal-200 flex items-center">
              <HomeIcon className="w-5 h-5 mr-1" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link to="/products" className="hover:text-teal-200">Shop</Link>
            <Link to="/cart" className="relative hover:text-teal-200">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold rounded-full px-1.5">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/login" className="hover:text-teal-200">
              <User className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
