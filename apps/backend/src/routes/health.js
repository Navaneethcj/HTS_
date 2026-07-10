import { Router } from 'express';
import sql from '../db/neon.js';

const router = Router();

// Basic liveness check
router.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

// Checks that the API can actually reach the Neon database
router.get('/db', async (req, res) => {
  try {
    const result = await sql`SELECT NOW() AS now`;
    res.json({ status: 'ok', dbTime: result[0].now });
  } catch (err) {
    console.error('DB health check failed:', err);
    res.status(500).json({ status: 'error', message: 'Database unreachable' });
  }
});

export default router;
