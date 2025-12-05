import express, { Request, Response } from 'express';
import { pool } from './db/mysql';
import studentRoutes from './routes/student.routes';
import { requestLogger } from './middleware/request-logger';
import { errorHandler } from './middleware/error-handler';
import { config } from './config';


const app = express();
app.use(express.json());
app.use(requestLogger);


app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'studyhall-monolith', timestamp: new Date().toISOString() });
});

app.get('/db-health', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<any[]>('SELECT NOW() as currentTime');
    res.json({ status: 'db-ok', currentTime: rows[0].currentTime });
  } catch (error) {
    res.status(500).json({ status: 'db-error', error: (error as Error).message });
  }
});

const PORT = config.port;
app.listen(PORT, () => {
  console.log(`Monolith (dev) listening on http://localhost:${PORT}`);
});

// existing middleware…
app.use('/students', studentRoutes);

app.use(errorHandler);

