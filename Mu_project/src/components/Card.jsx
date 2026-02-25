import { FaUsers, FaShoppingCart, FaDollarSign, FaBox } from "react-icons/fa";

const Card = ({ title, value, icon, color, growth }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-2xl transition duration-300 cursor-pointer relative overflow-hidden">

      {/* Top Color Bar */}
      <div className={`absolute top-0 left-0 w-full h-1 ${color}`}></div>

      <div className="flex items-center justify-between">
        
        {/* Text */}
        <div>
          <h2 className="text-gray-500 text-sm uppercase tracking-wide">
            {title}
          </h2>

          <p className="text-3xl font-bold mt-2">
            {value}
          </p>

          <p className={`text-sm mt-2 ${growth >= 0 ? "text-green-600" : "text-red-600"}`}>
            {growth >= 0 ? `▲ ${growth}%` : `▼ ${Math.abs(growth)}%`}
          </p>
        </div>

        {/* Icon */}
        <div className="text-4xl text-gray-300">
          {icon}
        </div>

      </div>
    </div>
  );
};

export default Card;