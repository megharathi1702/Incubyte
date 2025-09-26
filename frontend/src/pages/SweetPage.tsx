import React, { useEffect, useState } from 'react';
import { Sweet } from './AdminPage';

type Props = {
  onLogout: () => void;
};

export default function SweetsPage({ onLogout }: Props) {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [cart, setCart] = useState<Sweet[]>([]);

  useEffect(() => {
    const data = localStorage.getItem('sweets');
    if (data) setSweets(JSON.parse(data));

    const cartData = localStorage.getItem('cart');
    if (cartData) setCart(JSON.parse(cartData));
  }, []);

  const handleAddToCart = (sweet: Sweet) => {
    if (sweet.quantity <= 0) return;
    const existing = cart.find(s => s.id === sweet.id);
    let newCart;
    if (existing) {
      newCart = cart.map(s => s.id === sweet.id ? { ...s, quantity: s.quantity + 1 } : s);
    } else {
      newCart = [...cart, { ...sweet, quantity: 1 }];
    }
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));

    const updatedSweets = sweets.map(s => s.id === sweet.id ? { ...s, quantity: s.quantity - 1 } : s);
    setSweets(updatedSweets);
    localStorage.setItem('sweets', JSON.stringify(updatedSweets));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-yellow-50 to-pink-100 p-8 font-sans">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-purple-700">Sweet Shop 🍬</h1>
        <button
          onClick={onLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md transition"
        >
          Logout
        </button>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-purple-600 mb-4">Available Sweets</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sweets.map(s => (
            <div key={s.id} className="bg-white p-5 rounded-xl shadow-lg flex flex-col justify-between hover:scale-105 transform transition">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{s.name}</h3>
                <p className="text-gray-600 mb-1">{s.category}</p>
                <p className="text-gray-700 font-semibold mb-2">₹{s.price}</p>
                <p className={`font-medium ${s.quantity <= 0 ? 'text-red-500' : 'text-green-600'}`}>
                  {s.quantity > 0 ? `In Stock: ${s.quantity}` : 'Out of Stock'}
                </p>
              </div>
              <button
                disabled={s.quantity <= 0}
                onClick={() => handleAddToCart(s)}
                className={`mt-4 px-3 py-2 rounded-lg text-white font-medium transition ${
                  s.quantity <= 0
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700'
                }`}
              >
                {s.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-purple-600 mb-4">Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty 😢</p>
        ) : (
          <ul className="space-y-3">
            {cart.map(c => (
              <li key={c.id} className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
                <span className="font-medium text-gray-800">{c.name}</span>
                <span className="text-gray-600">Qty: {c.quantity}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
