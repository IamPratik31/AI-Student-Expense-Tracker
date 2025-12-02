import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const ChartComponent = ({ expenses, type = 'pie' }) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <p>No data available for chart</p>
      </div>
    );
  }

  // Process expenses data
  const categoryTotals = {};
  expenses.forEach(exp => {
    const category = exp.category || 'Others';
    const amount = exp.amount || 0;
    categoryTotals[category] = (categoryTotals[category] || 0) + amount;
  });

  const categories = Object.keys(categoryTotals);
  const amounts = Object.values(categoryTotals);

  const colors = [
    '#3B82F6', // blue
    '#10B981', // green
    '#F59E0B', // orange
    '#EF4444', // red
    '#8B5CF6', // purple
    '#EC4899', // pink
    '#06B6D4', // cyan
    '#84CC16'  // lime
  ];

  if (type === 'pie') {
    const pieData = {
      labels: categories,
      datasets: [
        {
          data: amounts,
          backgroundColor: colors.slice(0, categories.length),
          borderColor: '#ffffff',
          borderWidth: 2
        }
      ]
    };

    const pieOptions = {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    };

    return (
      <div className="h-64 flex items-center justify-center">
        <Pie data={pieData} options={pieOptions} />
      </div>
    );
  }

  if (type === 'bar') {
    const barData = {
      labels: categories,
      datasets: [
        {
          label: 'Amount (₹)',
          data: amounts,
          backgroundColor: colors.slice(0, categories.length),
          borderColor: colors.slice(0, categories.length),
          borderWidth: 1
        }
      ]
    };

    const barOptions = {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return '₹' + value;
            }
          }
        }
      }
    };

    return (
      <div className="h-64 flex items-center justify-center">
        <Bar data={barData} options={barOptions} />
      </div>
    );
  }

  return null;
};

export default ChartComponent;

