// React import to create the component
import React from "react";

// Icons used to represent different services
import {
  FaBroom,
  FaLaptop,
  FaBook,
  FaDumbbell,
  FaCalendarAlt,
  FaTools,
  FaStar,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

// PopularServices component
const PopularServices = () => {

  // Static list of popular services
  // Each object represents one service card
  const services = [
    {
      title: "Home Cleaning",
      icon: <FaBroom className="text-2xl text-blue-600" />,
      rating: 4.9,
      jobs: 1240,
      description: "Quick and reliable full-home cleaning service.",
    },
    {
      title: "Tech Support",
      icon: <FaLaptop className="text-2xl text-purple-600" />,
      rating: 4.8,
      jobs: 980,
      description: "Expert help for devices, software, and network issues.",
    },
    {
      title: "Tutoring",
      icon: <FaBook className="text-2xl text-green-600" />,
      rating: 4.5,
      jobs: 760,
      description: "Personalized tutoring for studies and skill building.",
    },
    {
      title: "Fitness Training",
      icon: <FaDumbbell className="text-2xl text-red-600" />,
      rating: 4.6,
      jobs: 540,
      description: "One-on-one training for fitness and wellness goals.",
    },
    {
      title: "Event Planning",
      icon: <FaCalendarAlt className="text-2xl text-pink-600" />,
      rating: 4.7,
      jobs: 320,
      description: "Complete planning for personal and business events.",
    },
    {
      title: "Home Repair",
      icon: <FaTools className="text-2xl text-orange-600" />,
      rating: 4.5,
      jobs: 890,
      description: "Fast and trusted repair solutions for your home.",
    },
  ];

  // Component UI
  return (
    // Main wrapper with max width and spacing
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">

      {/* Section header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Popular Services
          </h2>
          <p className="text-gray-600 mt-2">
            Most booked services this week
          </p>
        </div>

        {/* View all services button */}
        <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2">
          View all services
          <FaArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Grid layout for service cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Create a card for each service */}
        {services.map((service, index) => (
          <div
            key={index} // Unique key for each card
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer"
          >

            {/* Icon and rating */}
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 bg-blue-50 rounded-xl">
                {service.icon}
              </div>

              <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-xl">
                <FaStar className="text-md text-yellow-400" />
                <span className="font-semibold">
                  {service.rating}
                </span>
              </div>
            </div>

            {/* Service title and booking count */}
            <h3 className="font-semibold flex items-center justify-between text-gray-900 mb-2">
              {service.title}

              <div className="flex text-md items-center gap-2 text-gray-500">
                <FaUsers className="w-4 h-4" />
                <span>
                  {service.jobs.toLocaleString()} Booked
                </span>
              </div>
            </h3>

            {/* Short service description */}
            <div className="text-sm text-gray-400">
              {service.description}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

// Export component
export default PopularServices;
