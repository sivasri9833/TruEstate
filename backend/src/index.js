import express from 'express';
import cors from 'cors';
import salesRoutes from './routes/salesRoutes.js';
import { loadSalesData } from './utils/dataLoader.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Load sales data on startup
await loadSalesData();

// Routes
app.use('/api/sales', salesRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Retail Sales API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


