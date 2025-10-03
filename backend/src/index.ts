import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import * as dotenv from "dotenv";
dotenv.config({ path: './.env' });
import path from "path";
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import pinoHttp from 'pino-http';
import { authRouter } from './routes/auth.js';
import { campaignsRouter } from './routes/campaigns.js';
import { leadsRouter } from './routes/leads.js';

const app = express();
const port = Number(process.env.PORT) || 4000;
dotenv.config({
  path: path.resolve(process.cwd(), ".env"), // always load from project root
});
console.log("DATABASE_URL being used:", process.env.DATABASE_URL);

app.use(pinoHttp.default());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRouter);
app.use('/api/campaigns', campaignsRouter);
app.use('/api/leads', leadsRouter);

app.use((err: any, req: any, res: any, next: any) => {
  req.log?.error({ err }, 'Unhandled error');
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
