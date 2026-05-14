// Importing React and useState hook for component state management
import React, { useState } from "react";
import PopularServices from "./PopularServices"
// Importing icons used across the home page UI
import {
  FaShieldAlt,
  FaClock,
  FaCheckCircle,
  FaSearch,
  FaArrowRight,
  FaStar,
  FaUsers,
  FaThumbsUp,
  FaAward,
  FaUserCheck,
  FaHome,
  FaTools,
  FaWrench,
  FaBug,
  FaHammer,
  FaBolt,
} from "react-icons/fa";

// Importing Navbar component
import Navbar from "./Navbar";

// Home page main component
const Home = () => {
  // State to store search input value
  const [searchQuery, setSearchQuery] = useState("");

  // Statistics data shown on home page
  const stats = [
    { value: "50K+", label: "Happy Customers", icon: "👥" },
    { value: "10K+", label: "Service Pros", icon: "⚡" },
    { value: "4.8/5", label: "Avg Rating", icon: "⭐" },
    { value: "98%", label: "Success Rate", icon: "🎯" },
  ];

  // Key features of the platform
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Verified Professionals",
      desc: "ID verified and background-checked service experts.",
    },
    {
      icon: <FaClock />,
      title: "Quick Response",
      desc: "Get connected within 15 minutes, anytime.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Quality Assurance",
      desc: "Guaranteed quality or full support.",
    },
  ];

  // Popular service categories shown as quick buttons
  const popularServices = [
    { name: "Home Cleaning", icon: <FaHome /> },
    { name: "AC Repair", icon: <FaTools /> },
    { name: "Plumbing", icon: <FaWrench /> },
    { name: "Electrical", icon: <FaBolt /> },
    { name: "Pest Control", icon: <FaBug /> },
    { name: "Carpentry", icon: <FaHammer /> },
  ];

  // Customer testimonials data
  const testimonials = [
    {
      quote: "Professional service and very polite staff.",
      aspect: "Great Experience",
      icon: <FaThumbsUp />,
    },
    {
      quote: "Skilled experts who know their work well.",
      aspect: "Trusted Professionals",
      icon: <FaAward />,
    },
    {
      quote: "On-time service and transparent pricing.",
      aspect: "Reliable",
      icon: <FaUserCheck />,
    },
  ];

  // Function to handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  return (
    <>
      {/* Top navigation bar */}
      <Navbar />

      {/* Main container */}
      <div className="min-h-screen bg-gray-50 text-gray-800">
        {/* HERO SECTION */}
        <section className="px-4 py-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-2 items-center">
            {/* Left content area */}
            <div className="text-center md:text-left">
              {/* Main heading */}
              <h1 className="text-4xl md:text-5xl font-bold mb-2 leading-tight text-gray-900">
                Find Trusted{" "}
                <span className="text-blue-600">Smart Services</span>
              </h1>

              {/* Subheading text */}
              <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto md:mx-0">
                Book verified professionals for home services, repairs, and tech
                support.
              </p>

              {/* Search form */}
              <form
                onSubmit={handleSearch}
                className="flex gap-2 max-w-xl mx-auto md:mx-0"
              >
                {/* Search input field */}
                <div className="flex-1 relative">
                  <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="What service do you need?"
                    className="w-full pl-12 pr-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Search button */}
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg font-semibold flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  Search <FaArrowRight />
                </button>
              </form>

              {/* Popular service quick buttons */}
              <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                {popularServices.map((service, i) => (
                  <button
                    key={i}
                    className="px-4 py-2 rounded-lg text-sm flex items-center gap-2 bg-white border border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 transition"
                  >
                    <span className="text-blue-600">{service.icon}</span>
                    {service.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Right visual section */}
            <div className="flex justify-center md:justify-end">
              {/* Promotional animation video */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-md md:max-w-lg"
              >
                <source
                  src="https://ouch-prod-src-cdn.icons8.com/cx/videos/WTxTnDc9E6hpbj8x.webm"
                  type="video/webm"
                />
              </video>
            </div>
          </div>
        </section>
        
        <section className="py-16">
          <PopularServices/>
        </section>

        {/* STATS SECTION */}
        <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-6 text-center"
            >
              <div className="text-2xl font-bold flex justify-center gap-2 mb-2">
                <span>{stat.icon}</span>
                <span className="text-blue-600">{stat.value}</span>
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* FEATURES SECTION */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            {/* Section heading */}
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3 text-gray-900">
                Why Choose Us
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We connect you with reliable and verified service professionals.
              </p>
            </div>

            {/* Feature cards */}
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition"
                >
                  <div className="w-14 h-14 mb-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-2xl">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              {/* Testimonials header */}
              <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <div className="flex items-center gap-4 mb-6 md:mb-0">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <FaUsers />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">
                      10,000+ Customers
                    </div>
                    <div className="text-gray-600">Trust our services</div>
                  </div>
                </div>

                {/* Star rating display */}
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                  <span className="ml-2 text-blue-600 font-semibold">
                    4.8/5
                  </span>
                </div>
              </div>

              {/* Individual testimonials */}
              <div className="grid md:grid-cols-3 gap-6">
                {testimonials.map((item, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-5"
                  >
                    <div className="flex items-center gap-2 mb-2 text-blue-600">
                      {item.icon}
                      <span className="text-gray-900 font-semibold">
                        {item.aspect}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">“{item.quote}”</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION SECTION */}
        <section className="max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="bg-blue-600 text-white rounded-2xl p-10">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of customers using Smart Services today.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-3 rounded-lg bg-white text-blue-600 font-semibold hover:bg-gray-100 transition">
                Find a Service
              </button>
              <button className="px-8 py-3 rounded-lg border border-white font-semibold hover:bg-white hover:text-blue-600 transition">
                Become a Pro
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// Exporting Home component
export default Home;
