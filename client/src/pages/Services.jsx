// React import for creating the component
import React from "react";

// Rupee icon for price display
import { FaRupeeSign } from "react-icons/fa";

// Services component receives services list and booking function as props
const Services = ({ services, bookService }) => {
  return (
    // Main card container
    <div className="bg-white rounded-2xl shadow p-6">

      {/* Header section */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Available Services
        </h2>

        {/* Total services count */}
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
          {services.length} services
        </span>
      </div>

      {/* Services grid */}
      <div className="grid md:grid-cols-2 gap-4">

        {/* Loop through services and show each service card */}
        {services.map((s) => (
          <div
            key={s._id} // Unique key for React
            className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
          >
            {/* Service title and status */}
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-lg text-gray-900">
                {s.title}
              </h3>

              <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded">
                Available
              </span>
            </div>

            {/* Service description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {s.description}
            </p>

            {/* Price and booking button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center text-gray-900 font-bold">
                <FaRupeeSign className="text-gray-500" />
                <span className="text-lg">
                  {s.price}
                </span>
              </div>

              {/* Book service button */}
              <button
                onClick={() => bookService(s._id)}
                className="px-4 py-2 rounded-md font-medium text-white bg-[#2563EB] shadow-md hover:bg-[#1D4ED8] hover:shadow-lg transition-all duration-300"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Export component for use in other pages
export default Services;
