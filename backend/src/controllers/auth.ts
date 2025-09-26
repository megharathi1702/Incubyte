import { Request, Response } from 'express';
import User from '../models/User';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'VERY_SECRET_KEY';

export const register = async (req: Request, res: Response) => {
  console.log("Register request body:", req.body);
  const { email, password, name, role } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "Missing fields" });

  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "User exists" });

    const user = new User({ email, password, name, role: role || "user" });
    await user.save();

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err: any) {
    console.error("Register error:", err); // <-- log real error
    res.status(500).json({ error: err.message || "Server error" });
  }
};


export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const match = await user.comparePassword(password);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
