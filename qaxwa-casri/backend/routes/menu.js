import express from 'express';
import db from '../database.js';

const router = express.Router();

// GET /api/menu — Dhammaan menu items
router.get('/', (req, res) => {
  try {
    const items = db.prepare('SELECT * FROM menu_items WHERE is_available = 1 ORDER BY category, id').all();
    res.json({ success: true, data: items });
  } catch (error) {
    console.error('Menu fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error - menu items lama heli karin' });
  }
});

// GET /api/menu/:category — Filter by category
router.get('/:category', (req, res) => {
  try {
    const { category } = req.params;
    const items = db.prepare('SELECT * FROM menu_items WHERE category = ? AND is_available = 1 ORDER BY id').all(category);
    res.json({ success: true, data: items });
  } catch (error) {
    console.error('Menu category fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
