import React, { useState, useEffect } from 'react';

export type Sweet = {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
};

export default function AdminPage() {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [editing, setEditing] = useState<Sweet | null>(null);
  const [form, setForm] = useState<Sweet>({
    id: '',
    name: '',
    category: '',
    price: 0,
    quantity: 0,
    description: ''
  });

  useEffect(() => {
    const data = localStorage.getItem('sweets');
    if (data) setSweets(JSON.parse(data));
  }, []);

  const saveToStorage = (newSweets: Sweet[]) => {
    setSweets(newSweets);
    localStorage.setItem('sweets', JSON.stringify(newSweets));
  };

  const handleEdit = (s: Sweet) => {
    setEditing(s);
    setForm(s);
  };

  const handleDelete = (id: string) => {
    const filtered = sweets.filter(s => s.id !== id);
    saveToStorage(filtered);
  };

  const handleSubmit = () => {
    if (editing) {
      const updated = sweets.map(s => (s.id === editing.id ? form : s));
      saveToStorage(updated);
      setEditing(null);
    } else {
      const newSweet = { ...form, id: Date.now().toString() };
      saveToStorage([...sweets, newSweet]);
    }
    setForm({ id: '', name: '', category: '', price: 0, quantity: 0, description: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <h1 className="text-4xl font-bold text-purple-700 mb-6">Admin Panel 🍭</h1>

      {/* Form */}
      <div className="bg-white p-6 rounded-xl shadow-md max-w-md mb-10">
        <h2 className="text-2xl font-semibold mb-4">{editing ? 'Edit Sweet' : 'Add New Sweet'}</h2>
        <div className="flex flex-col gap-4">
          <input
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Category"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
          />
          <input
            type="number"
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Price"
            value={form.price}
            onChange={e => setForm({ ...form, price: Number(e.target.value) })}
          />
          <input
            type="number"
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Quantity"
            value={form.quantity}
            onChange={e => setForm({ ...form, quantity: Number(e.target.value) })}
          />
          <input
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
          <button
            onClick={handleSubmit}
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg py-2 transition"
          >
            {editing ? 'Update Sweet' : 'Add Sweet'}
          </button>
        </div>
      </div>

      {/* Sweet List */}
      <h2 className="text-2xl font-semibold text-purple-600 mb-4">Current Sweets</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {sweets.map(s => (
          <div key={s.id} className="bg-white p-5 rounded-xl shadow-lg flex flex-col justify-between hover:scale-105 transform transition">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{s.name}</h3>
              <p className="text-gray-600 mb-1">{s.category} — ₹{s.price}</p>
              <p className={`font-medium mb-1 ${s.quantity <= 0 ? 'text-red-500' : 'text-green-600'}`}>
                Qty: {s.quantity}
              </p>
              {s.description && <p className="text-gray-500 text-sm">{s.description}</p>}
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleEdit(s)}
                className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white font-medium rounded-lg py-2 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(s.id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg py-2 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
