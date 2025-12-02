const express = require('express');
const router = express.Router();
const Budget = require('../models/Budget');
const Expense = require('../models/Expense');
const auth = require('../middleware/auth');

// POST /api/set-budget
router.post('/set-budget', auth, async (req, res) => {
  try {
    const { monthlyBudget } = req.body;

    if (!monthlyBudget || monthlyBudget < 0) {
      return res.status(400).json({ message: 'Please provide a valid budget amount' });
    }

    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    let budget = await Budget.findOne({ userId: req.userId });

    if (budget) {
      budget.monthlyBudget = parseFloat(monthlyBudget);
      budget.month = month;
      budget.year = year;
      await budget.save();
    } else {
      budget = new Budget({
        userId: req.userId,
        monthlyBudget: parseFloat(monthlyBudget),
        month,
        year
      });
      await budget.save();
    }

    res.json({ message: 'Budget set successfully', budget });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/get-budget
router.get('/get-budget', auth, async (req, res) => {
  try {
    const budget = await Budget.findOne({ userId: req.userId });

    if (!budget) {
      return res.json({ monthlyBudget: 0, totalSpent: 0, remainingBalance: 0 });
    }

    // Calculate current month expenses
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const expenses = await Expense.find({
      userId: req.userId,
      date: { $gte: startOfMonth, $lte: endOfMonth }
    });

    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const remainingBalance = budget.monthlyBudget - totalSpent;

    res.json({
      monthlyBudget: budget.monthlyBudget,
      totalSpent,
      remainingBalance: parseFloat(remainingBalance.toFixed(2))
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

