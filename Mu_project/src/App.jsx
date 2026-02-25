import DashboardLayout from "./components/DashboardLayout";
import Card from "./components/Card";
import {
  FaUsers,
  FaShoppingCart,
  FaDollarSign,
  FaBox,
  FaEnvelope,
  FaChartLine,
} from "react-icons/fa";

function App() {
  const dashboardData = [
    {
      title: "Total Users",
      value: "1,200",
      icon: <FaUsers />,
      growth: 12,
    },
    {
      title: "Total Sales",
      value: "$5,400",
      icon: <FaShoppingCart />,
      growth: -5,
    },
    {
      title: "Revenue",
      value: "$12,000",
      icon: <FaDollarSign />,
      growth: 8,
    },
    {
      title: "Products",
      value: "150",
      icon: <FaBox />,
      growth: 3,
    },
    {
      title: "Messages",
      value: "89",
      icon: <FaEnvelope />,
      growth: 15,
    },
    {
      title: "Performance",
      value: "87%",
      icon: <FaChartLine />,
      growth: 6,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10">
        
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold dark:text-white">
            Welcome Back, Shakir 👋
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Here is what’s happening in your dashboard today.
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {dashboardData.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              value={item.value}
              icon={item.icon}
              growth={item.growth}
            />
          ))}
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 dark:text-white">
            Recent Activity
          </h2>

          <ul className="space-y-3 text-gray-600 dark:text-gray-300">
            <li>✅ New user registered</li>
            <li>💰 Payment received from client</li>
            <li>📦 New product added</li>
            <li>📩 New message received</li>
            <li>📊 Monthly report generated</li>
          </ul>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default App;