const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');
const { aiCategorize } = require('../ai/aiService');

// POST /api/add-expense
router.post('/add-expense', auth, async (req, res) => {
  try {
    const { title, amount, description } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ message: 'Please provide title and amount' });
    }

    // AI auto-categorization
    const category = aiCategorize(description || title);

    const expense = new Expense({
      userId: req.userId,
      title,
      amount: parseFloat(amount),
      description: description || '',
      category
    });

    await expense.save();
    res.status(201).json({ message: 'Expense added successfully', expense });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/expenses
router.get('/expenses', auth, async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const expenses = await Expense.find({
      userId: req.userId,
      date: { $gte: startOfMonth, $lte: endOfMonth }
    }).sort({ date: -1 });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

