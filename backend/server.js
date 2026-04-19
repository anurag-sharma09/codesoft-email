import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import templateRoutes from './routes/templateRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5173'],
  credentials: true,
}));
app.use(express.json({ limit: '2mb' })); // Templates can be large HTML strings

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/templates', templateRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Nexus API running.', timestamp: new Date().toISOString() });
});

// ─── Database Connection ──────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/nexus_campaigns')
  .then(() => console.log('✅  MongoDB connected successfully.'))
  .catch((err) => console.error('❌  MongoDB connection error:', err.message));

// ─── Server listener ────────────────────────────────────────────────────────
// Only start the server if we're not running in a serverless environment (Vercel)
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀  Server running on http://localhost:${PORT}`);
  });
}

// Export for Vercel
export default app;

