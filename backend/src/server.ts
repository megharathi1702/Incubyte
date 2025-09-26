import app from './app';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const PORT = process.env.PORT || 4000;
// const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/sweetshop';
const MONGO = process.env.MONGO_URI || 'mongodb+srv://sarthak:sd22117082@cluster0.umnrkxf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(MONGO).then(() => {
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log('Server running on', PORT));
}).catch(err => {
  console.error('MongoDB connection error', err);
});
