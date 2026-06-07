import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import authRouter from './routes/AuthRouter.js';
import connectDB from './CONFIG/dbconnection.js';
const app = express();
const PORT = process.env.PORT || 8080;

connectDB();

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
}));
app.use(express.json());

app.use('/auth', authRouter);

app.get('/', (req, res) => {
    res.json({ message: 'hello from auth server' });
});

app.listen(PORT, () => {
    console.log('server listening on port', PORT);
});