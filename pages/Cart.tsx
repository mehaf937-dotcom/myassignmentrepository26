
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2 } from 'lucide-react';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Your bag is empty!</h1>
        <p className="text-gray-600 mb-8">It looks like you haven't added anything yet.</p>
        <Link to="/products" className="bg-teal-600 text-white px-6 py-3 rounded-lg font-bold">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-10">Your Shopping Bag</h1>
      
      <div className="bg-white border rounded-xl overflow-hidden mb-10">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-bold">Product</th>
              <th className="p-4 font-bold">Quantity</th>
              <th className="p-4 font-bold text-right">Price</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {cart.map(item => (
              <tr key={item.id} className="border-b last:border-b-0">
                <td className="p-4 flex items-center space-x-4">
                  <img src={item.image} className="w-16 h-16 rounded object-cover" />
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className="text-xs text-gray-400 uppercase">{item.category}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="border px-2 rounded">-</button>
                    <span className="font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="border px-2 rounded">+</button>
                  </div>
                </td>
                <td className="p-4 text-right font-bold">
                  {(item.price * item.quantity).toFixed(2)}
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <div className="w-full max-w-sm bg-gray-50 p-6 rounded-xl border">
          <div className="flex justify-between text-xl font-bold mb-6">
            <span>Total:</span>
            <span>{cartTotal.toFixed(2)}</span>
          </div>
          <button className="w-full bg-teal-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-teal-700">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
