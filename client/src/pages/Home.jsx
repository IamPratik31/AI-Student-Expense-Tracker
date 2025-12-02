import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            AI-Based Student Expense Tracker
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Track your expenses smartly with AI-powered insights and categorization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
            >
              Sign Up
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">🤖 AI Categorization</h3>
              <p className="text-gray-600">Automatically categorize your expenses using AI</p>
            </div>
            <div className="p-6 bg-green-50 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-2">📊 Smart Insights</h3>
              <p className="text-gray-600">Get AI-powered insights about your spending habits</p>
            </div>
            <div className="p-6 bg-purple-50 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-2">💰 Budget Tracking</h3>
              <p className="text-gray-600">Set budgets and track your monthly spending</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

