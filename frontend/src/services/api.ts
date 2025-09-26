export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function register(email: string, password: string, name: string, role?: string) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ email, password, name, role }) // include name and role
  });
  if (!res.ok) {
    const err = await res.json();
    console.error('Registration failed:', err);
    return null;
  }
  return res.json();
}


export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) return null;
  return res.json();
}

export async function fetchSweets(token: string) {
  const res = await fetch(`${API_BASE}/api/sweets`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) return [];
  return res.json();
}

export async function purchaseSweet(id: string, token: string, quantity=1) {
  const res = await fetch(`${API_BASE}/api/sweets/${id}/purchase`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ quantity })
  });
  return res.json();
}
