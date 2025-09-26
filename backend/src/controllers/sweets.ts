import { Request, Response } from 'express';
import Sweet from '../models/Sweet';

export const listSweets = async (req: Request, res: Response) => {
  const sweets = await Sweet.find();
  res.json(sweets);
};

export const searchSweets = async (req: Request, res: Response) => {
  const { name, category, minPrice, maxPrice } = req.query as any;
  const filter: any = {};
  if (name) filter.name = { $regex: name, $options: 'i' };
  if (category) filter.category = category;
  if (minPrice) filter.price = { ...(filter.price||{}), $gte: Number(minPrice) };
  if (maxPrice) filter.price = { ...(filter.price||{}), $lte: Number(maxPrice) };
  const sweets = await Sweet.find(filter);
  res.json(sweets);
};

export const createSweet = async (req: Request, res: Response) => {
  try {
    const { name, category, price, quantity, description } = req.body;
    const s = new Sweet({ name, category, price, quantity, description });
    await s.save();
    res.status(201).json(s);
  } catch (err:any) {
    res.status(400).json({ error: err.message });
  }
};

export const updateSweet = async (req: Request, res: Response) => {
  const { id } = req.params;
  const update = req.body;
  try {
    const s = await Sweet.findByIdAndUpdate(id, update, { new: true });
    if (!s) return res.status(404).json({ error: 'Not found' });
    res.json(s);
  } catch (err:any) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteSweet = async (req: Request, res: Response) => {
  const { id } = req.params;
  await Sweet.findByIdAndDelete(id);
  res.json({ ok: true });
};

export const purchaseSweet = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { quantity = 1 } = req.body;
  const s = await Sweet.findById(id);
  if (!s) return res.status(404).json({ error: 'Not found' });
  if (s.quantity < quantity) return res.status(400).json({ error: 'Insufficient quantity' });
  s.quantity -= quantity;
  await s.save();
  res.json(s);
};

export const restockSweet = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { quantity = 1 } = req.body;
  const s = await Sweet.findById(id);
  if (!s) return res.status(404).json({ error: 'Not found' });
  s.quantity += Number(quantity);
  await s.save();
  res.json(s);
};
