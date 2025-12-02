const ExpenseCard = ({ expense }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Food: 'bg-orange-100 text-orange-800',
      Travel: 'bg-blue-100 text-blue-800',
      Shopping: 'bg-pink-100 text-pink-800',
      Education: 'bg-green-100 text-green-800',
      Entertainment: 'bg-purple-100 text-purple-800',
      Others: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.Others;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition duration-200 border border-gray-200">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-800">{expense.title}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(expense.category)}`}>
              {expense.category}
            </span>
          </div>
          {expense.description && (
            <p className="text-gray-600 text-sm mb-2">{expense.description}</p>
          )}
          <p className="text-gray-500 text-xs">{formatDate(expense.date)}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">₹{expense.amount.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default ExpenseCard;

