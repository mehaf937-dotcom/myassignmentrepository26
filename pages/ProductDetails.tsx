
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <div className="p-20 text-center">Product not found. <Link to="/products" className="text-teal-600">Back to shop</Link></div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <Link to="/products" className="text-teal-600 mb-8 inline-block hover:underline">← Back to Gallery</Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <img src={product.image} alt={product.name} className="w-full rounded-xl shadow-lg" />
        
        <div>
          <span className="text-teal-600 font-bold tracking-widest text-sm uppercase">{product.category}</span>
          <h1 className="text-4xl font-bold mt-2 mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-gray-900 mb-6">{product.price.toFixed(2)}</p>
          <div className="h-px bg-gray-200 mb-6"></div>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">{product.description}</p>
          
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-amber-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-amber-600 transition-colors shadow-md"
          >
            Add to Shopping Bag
          </button>
          
          <div className="mt-8 p-4 bg-teal-50 rounded-lg text-teal-800 text-sm">
            ✓ Free Shipping on this item<br />
            ✓ Handmade with sustainable materials<br />
            ✓ 14-day return policy
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
