import request from 'supertest';
import app from '../src/app';
import mongoose from 'mongoose';
import User from '../src/models/User';

const MONGO = 'mongodb://127.0.0.1:27017/sweetshop_test';

beforeAll(async () => {
  await mongoose.connect(MONGO);
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Auth', () => {
  it('registers and logs in a user', async () => {
    const email = 'test@example.com';
    const password = 'password123';
    const reg = await request(app).post('/api/auth/register').send({ email, password });
    expect(reg.status).toBe(200);
    expect(reg.body.token).toBeTruthy();

    const login = await request(app).post('/api/auth/login').send({ email, password });
    expect(login.status).toBe(200);
    expect(login.body.token).toBeTruthy();
  });
});
