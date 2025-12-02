// AI Feature 1: Auto Categorization
function aiCategorize(text) {
  if (!text) return 'Others';
  
  const lowerText = text.toLowerCase();
  
  const categories = {
    Food: ['lunch', 'dinner', 'snacks', 'food', 'pizza', 'burger', 'restaurant', 'cafe', 'breakfast', 'meal'],
    Travel: ['bus', 'train', 'uber', 'ola', 'auto', 'fuel', 'taxi', 'metro', 'cab', 'transport'],
    Shopping: ['shopping', 'amazon', 'flipkart', 'clothes', 'shoes', 'online', 'store', 'mall'],
    Education: ['book', 'books', 'fees', 'college', 'exam', 'pen', 'stationery', 'tuition', 'course'],
    Entertainment: ['movie', 'netflix', 'prime', 'game', 'cinema', 'concert', 'party', 'music']
  };
  
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      return category;
    }
  }
  
  return 'Others';
}

// AI Feature 2: Spending Insights
function generateAIInsights(expenses) {
  const insights = [];
  
  if (!expenses || expenses.length === 0) {
    return ['No expenses recorded yet. Start tracking your expenses!'];
  }
  
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const categoryTotals = {};
  
  expenses.forEach(exp => {
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  });
  
  // Insight 1: Total spending
  if (total > 3000) {
    insights.push('High spending this month. Consider reviewing your expenses.');
  } else if (total < 1000) {
    insights.push('Great job! You\'re keeping your expenses low this month.');
  } else {
    insights.push(`You've spent ₹${total.toFixed(2)} this month. Keep tracking!`);
  }
  
  // Insight 2: Food expenses
  if (categoryTotals['Food'] > 1500) {
    insights.push('Food expenses are high. Try meal planning to save money.');
  }
  
  // Insight 3: Travel expenses
  if (categoryTotals['Travel'] > 1200) {
    insights.push('Travel costs are high. Consider using public transport more often.');
  }
  
  // Insight 4: Highest category
  const highestCategory = Object.keys(categoryTotals).reduce((a, b) => 
    categoryTotals[a] > categoryTotals[b] ? a : b
  );
  insights.push(`Your highest spending category is ${highestCategory} (₹${categoryTotals[highestCategory].toFixed(2)}).`);
  
  return insights.slice(0, 4); // Return max 4 insights
}

// AI Feature 3: Monthly Expense Analysis
function analyzeExpenses(expenses) {
  if (!expenses || expenses.length === 0) {
    return {
      totalMonthlyExpense: 0,
      categoryWiseTotals: {},
      highestCategory: 'N/A',
      averageDailySpending: 0
    };
  }
  
  const totalMonthlyExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const categoryWiseTotals = {};
  expenses.forEach(exp => {
    categoryWiseTotals[exp.category] = (categoryWiseTotals[exp.category] || 0) + exp.amount;
  });
  
  const highestCategory = Object.keys(categoryWiseTotals).reduce((a, b) => 
    categoryWiseTotals[a] > categoryWiseTotals[b] ? a : b
  );
  
  // Calculate average daily spending (assuming current month)
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const averageDailySpending = totalMonthlyExpense / daysInMonth;
  
  return {
    totalMonthlyExpense,
    categoryWiseTotals,
    highestCategory,
    averageDailySpending: parseFloat(averageDailySpending.toFixed(2))
  };
}

module.exports = {
  aiCategorize,
  generateAIInsights,
  analyzeExpenses
};

