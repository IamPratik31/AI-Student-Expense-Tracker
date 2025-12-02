import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            💰 Expense Tracker
          </Link>
          
          <div className="flex items-center gap-4">
            {token ? (
              <>
            
                <Link
                  to="/dashboard"
                  className="text-gray-700 hover:text-blue-600 font-semibold transition duration-200"
                >
                  Dashboard
                </Link>
                <Link
                  to="/add-expense"
                  className="text-gray-700 hover:text-blue-600 font-semibold transition duration-200"
                >
                  Add Expense
                </Link>
                <Link
                  to="/insights"
                  className="text-gray-700 hover:text-blue-600 font-semibold transition duration-200"
                >
                  Insights
                </Link>
                <Link
                  to="/analysis"
                  className="text-gray-700 hover:text-blue-600 font-semibold transition duration-200"
                >
                  Analysis
                </Link>
                <Link
                  to="/budget"
                  className="text-gray-700 hover:text-blue-600 font-semibold transition duration-200"
                >
                  Budget
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-blue-600 font-semibold transition duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

