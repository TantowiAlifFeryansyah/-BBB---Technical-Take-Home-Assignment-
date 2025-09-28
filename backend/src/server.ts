import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import unitsRouter from './routes/units';

const app = express();
const originsEnv = process.env.FRONTEND_ORIGINS || '';
const allowedOrigins = originsEnv.split(',').map(s => s.trim()).filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.length===0) return cb(null,true);
    if (allowedOrigins.includes(origin)) return cb(null,true);
    return cb(new Error('Not allowed by CORS'), false);
  },
  credentials: true
}));
app.use(express.json());
app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/units', unitsRouter);

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`[server] http://localhost:${port}`));
