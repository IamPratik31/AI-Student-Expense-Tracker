const BudgetCard = ({ budget = {}, percentageUsed = 0 }) => {
  const monthlyBudget = budget.monthlyBudget || 0;
  const totalSpent = budget.totalSpent || 0;
  const remainingBalance = budget.remainingBalance || 0;
  const isOverBudget = remainingBalance < 0;
  const isNearLimit = percentageUsed >= 75 && percentageUsed < 100;

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-gray-600 text-sm font-semibold">Monthly Budget</p>
            <p className="text-3xl font-bold text-blue-600 mt-1">₹{monthlyBudget.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-600 text-sm font-semibold">Total Spent</p>
            <p className={`text-3xl font-bold mt-1 ${
              isOverBudget ? 'text-red-600' : 'text-green-600'
            }`}>
              ₹{totalSpent.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <p className="text-gray-700 font-semibold">Remaining Balance</p>
            <p className={`text-2xl font-bold ${
              isOverBudget ? 'text-red-600' : 
              isNearLimit ? 'text-orange-600' : 
              'text-green-600'
            }`}>
              {isOverBudget ? '-' : ''}₹{Math.abs(remainingBalance).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {monthlyBudget > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Budget Usage</span>
            <span className={`font-semibold ${
              percentageUsed >= 90 ? 'text-red-600' : 
              percentageUsed >= 75 ? 'text-orange-600' : 
              'text-green-600'
            }`}>
              {percentageUsed.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-300 ${
                percentageUsed >= 90 ? 'bg-red-600' : 
                percentageUsed >= 75 ? 'bg-orange-600' : 
                'bg-green-600'
              }`}
              style={{ width: `${Math.min(percentageUsed, 100)}%` }}
            ></div>
          </div>
        </div>
      )}

      {isOverBudget && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          ⚠️ You've exceeded your budget this month!
        </div>
      )}

      {isNearLimit && !isOverBudget && (
        <div className="bg-orange-100 border border-orange-400 text-orange-700 px-4 py-3 rounded-lg">
          ⚠️ You're approaching your budget limit. Spend wisely!
        </div>
      )}
    </div>
  );
};

export default BudgetCard;

