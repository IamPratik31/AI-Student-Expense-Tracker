import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import BudgetCard from '../components/BudgetCard';

const Budget = () => {
  const [budget, setBudget] = useState({ monthlyBudget: 0, totalSpent: 0, remainingBalance: 0 });
  const [inputBudget, setInputBudget] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchBudget();
  }, []);

  const fetchBudget = async () => {
    setFetching(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to view budget');
        setFetching(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/get-budget', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setBudget({
          monthlyBudget: data.monthlyBudget || 0,
          totalSpent: data.totalSpent || 0,
          remainingBalance: data.remainingBalance || 0
        });
        setInputBudget((data.monthlyBudget || 0).toString());
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Failed to fetch budget' }));
        setError(errorData.message || 'Failed to fetch budget');
      }
    } catch (error) {
      console.error('Error fetching budget:', error);
      setError('Network error. Please check if the server is running.');
    } finally {
      setFetching(false);
    }
  };

  const handleSetBudget = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/set-budget', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ monthlyBudget: parseFloat(inputBudget) })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Budget set successfully!');
        fetchBudget();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to set budget');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const percentageUsed = budget.monthlyBudget > 0 
    ? (budget.totalSpent / budget.monthlyBudget) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Monthly Budget</h1>
          <p className="text-gray-600">Set and track your monthly budget</p>
        </div>

        {fetching ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading budget data...</p>
            </div>
          </div>
        ) : (
          <>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Set Budget Form */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Set Monthly Budget</h2>
            
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                {success}
              </div>
            )}

            <form onSubmit={handleSetBudget} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Monthly Budget (₹)</label>
                <input
                  type="number"
                  value={inputBudget}
                  onChange={(e) => setInputBudget(e.target.value)}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter monthly budget"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50"
              >
                {loading ? 'Setting Budget...' : 'Set Budget'}
              </button>
            </form>
          </div>

          {/* Budget Overview */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Budget Overview</h2>
            <BudgetCard budget={budget} percentageUsed={percentageUsed} />
          </div>
        </div>

        {/* Progress Bar */}
        {budget.monthlyBudget > 0 && (
          <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-700 font-semibold">Budget Progress</span>
              <span className={`font-semibold ${
                percentageUsed >= 90 ? 'text-red-600' : 
                percentageUsed >= 75 ? 'text-orange-600' : 
                'text-green-600'
              }`}>
                {percentageUsed.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all duration-300 ${
                  percentageUsed >= 90 ? 'bg-red-600' : 
                  percentageUsed >= 75 ? 'bg-orange-600' : 
                  'bg-green-600'
                }`}
                style={{ width: `${Math.min(percentageUsed, 100)}%` }}
              ></div>
            </div>
            {percentageUsed >= 90 && (
              <p className="mt-2 text-red-600 font-semibold">⚠️ Warning: You're nearing your budget limit!</p>
            )}
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
};

export default Budget;

