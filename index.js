import express from 'express';
import dotenv from 'dotenv';
import usersRoutes from './src/routes/users.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/usuarios', usersRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Servidor Express funcionando correctamente' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
