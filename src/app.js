import express from 'express';
import dotenv from 'dotenv';
import ProductRoutes from './routes/productRoutes.js';
import AuthRoutes from './routes/authRoutes.js';
import UserRoutes from './routes/userRoutes.js';
import { swaggerUi, swaggerSpec } from './config/swagger.js';

dotenv.config();

const app = express();

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/products', ProductRoutes);
app.use('/api/auth', AuthRoutes);
app.use('/api/users', UserRoutes);

export default app;