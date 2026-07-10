import { Router } from 'express';
import sql from '../db/neon.js';

const router = Router();

// GET /api/items - list all items
router.get('/', async (req, res) => {
  try {
    const rows = await sql`SELECT id, name, created_at FROM items ORDER BY id ASC`;
    res.json(rows);
  } catch (err) {
    console.error('Failed to fetch items:', err);
    res.status(500).json({ message: 'Failed to fetch items' });
  }
});

// POST /api/items - create an item
router.post('/', async (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ message: 'name is required' });
  }
  try {
    const rows = await sql`
      INSERT INTO items (name) VALUES (${name})
      RETURNING id, name, created_at
    `;
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Failed to create item:', err);
    res.status(500).json({ message: 'Failed to create item' });
  }
});

export default router;
