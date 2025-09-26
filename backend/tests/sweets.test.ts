import request from 'supertest';
import app from '../src/app';
import mongoose from 'mongoose';
import User from '../src/models/User';
import Sweet from '../src/models/Sweet';

const MONGO = 'mongodb://127.0.0.1:27017/sweetshop_test';

let token: string;

beforeAll(async () => {
  await mongoose.connect(MONGO);
  await User.deleteMany({});
  await Sweet.deleteMany({});
  const admin = new User({ email: 'admin@example.com', password: 'pass', role: 'admin' });
  await admin.save();
  const res = await request(app).post('/api/auth/login').send({ email: 'admin@example.com', password: 'pass' });
  token = res.body.token;
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Sweets', () => {
  it('creates, lists, purchases and restocks sweets', async () => {
    const create = await request(app).post('/api/sweets').set('Authorization', `Bearer ${token}`).send({
      name: 'Gulab Jamun',
      category: 'Traditional',
      price: 10,
      quantity: 5
    });
    expect(create.status).toBe(201);
    const list = await request(app).get('/api/sweets').set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(Array.isArray(list.body)).toBe(true);

    const id = create.body._id;
    const purchase = await request(app).post(`/api/sweets/${id}/purchase`).set('Authorization', `Bearer ${token}`).send({ quantity: 2 });
    expect(purchase.status).toBe(200);
    expect(purchase.body.quantity).toBe(3);

    const restock = await request(app).post(`/api/sweets/${id}/restock`).set('Authorization', `Bearer ${token}`).send({ quantity: 5 });
    expect(restock.status).toBe(200);
    expect(restock.body.quantity).toBe(8);
  });
});
