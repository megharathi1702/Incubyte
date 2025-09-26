import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Props = {
  onLogin: (token: string, role: string) => void;
};

export default function LoginPage({ onLogin }: Props) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-pink-200 via-yellow-100 to-pink-100">
      <div className="bg-white shadow-2xl rounded-2xl p-10 max-w-md w-full">
        <h2 className="text-3xl font-bold text-center mb-6 text-pink-600">Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <button
          onClick={() => onLogin('dummy-token', 'user')}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold transition mb-4"
        >
          Login
        </button>
        <p className="text-center text-gray-600">
          Don’t have an account?{' '}
          <button onClick={() => navigate('/register')} className="text-pink-500 font-semibold hover:underline">
            Register
          </button>
        </p>
      </div>
    </div>
  );
}
