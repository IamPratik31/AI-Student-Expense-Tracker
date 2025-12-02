import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ChartComponent from '../components/ChartComponent';

const Analysis = () => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalysis();
  }, []);

  const fetchAnalysis = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/analysis', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysis(data);
      }
    } catch (error) {
      console.error('Error fetching analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <p className="text-gray-500 text-lg">No analysis available yet. Add some expenses to get started!</p>
          </div>
        </div>
      </div>
    );
  }

  const categoryEntries = Object.entries(analysis.categoryWiseTotals || {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Monthly Analysis</h1>
          <p className="text-gray-600">Detailed breakdown of your monthly expenses</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Total Monthly Expense</p>
            <p className="text-3xl font-bold text-blue-600">₹{analysis.totalMonthlyExpense.toFixed(2)}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Highest Category</p>
            <p className="text-3xl font-bold text-green-600">{analysis.highestCategory}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Average Daily Spending</p>
            <p className="text-3xl font-bold text-purple-600">₹{analysis.averageDailySpending.toFixed(2)}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <p className="text-gray-600 text-sm font-semibold mb-2">Total Categories</p>
            <p className="text-3xl font-bold text-orange-600">{categoryEntries.length}</p>
          </div>
        </div>

        {/* Charts */}
        {categoryEntries.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Category Distribution</h2>
              <ChartComponent expenses={categoryEntries.map(([category, amount]) => ({
                category,
                amount
              }))} type="pie" />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Category Comparison</h2>
              <ChartComponent expenses={categoryEntries.map(([category, amount]) => ({
                category,
                amount
              }))} type="bar" />
            </div>
          </div>
        )}

        {/* Category Details */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Category-wise Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {categoryEntries.map(([category, amount]) => {
                  const percentage = ((amount / analysis.totalMonthlyExpense) * 100).toFixed(1);
                  return (
                    <tr key={category} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-800">{category}</td>
                      <td className="py-3 px-4 text-right font-semibold text-gray-700">₹{amount.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right text-gray-600">{percentage}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis;

