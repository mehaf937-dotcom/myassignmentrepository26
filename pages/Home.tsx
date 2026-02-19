
import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const featured = products.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-teal-50 py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-teal-900 mb-6">Handmade art</h1>
          <p className="text-lg text-teal-700 mb-10">Discover unique, handmade treasures from local artisans. From pottery to knitting, find something special today.</p>
          <Link 
            to="/products" 
            className="bg-amber-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-600 shadow-lg inline-block"
          >
            Browse All Crafts
          </Link>
        </div>
      </section>

      {/* Featured Items */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">Featured Items</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 border-t">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Why Shop with Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-bold mb-2">Eco-Friendly</h3>
              <p className="text-gray-600">We use sustainable materials in all our handmade products.</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2">Unique Designs</h3>
              <p className="text-gray-600">Every piece is unique and made by a skilled artisan.</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-bold mb-2">Support Local</h3>
              <p className="text-gray-600">Your purchase directly supports small businesses.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
