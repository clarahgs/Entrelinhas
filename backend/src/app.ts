import express from 'express'
import cors from 'cors'
import { livroRoutes } from './routes/livro.routes.js';
import { fraseRoutes } from './routes/frase.routes.js';
import { authRoutes } from './routes/auth.routes.js';
import cookieParser from 'cookie-parser';
import { errorMiddleware } from './middleware/error.middleware.js';

const app = express();

app.use(express.json());

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));

app.use(cookieParser());

app.use('/livros', livroRoutes);
app.use('/livros', fraseRoutes);
app.use('/auth', authRoutes);
app.use(errorMiddleware);

export { app };