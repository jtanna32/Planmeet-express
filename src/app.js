import express from 'express';
import dotenv from 'dotenv';
import db from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

// initialize express app
const app = express();

//middleware to parse JSON requests
app.use(express.json());

// Default route to test the server
app.get('/', (req, res) => {
    res.send('PlanMeet Express API is running!');
});

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

export default app;