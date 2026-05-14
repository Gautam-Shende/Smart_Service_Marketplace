// Importing routing utilities from react-router-dom
import { Link, useNavigate, useLocation } from "react-router-dom";

// Importing icons from react-icons
import {
  FaTools,
  FaSignOutAlt,
  FaUser,
  FaPlus,
  FaClipboardList,
  FaBars,
  FaTimes,
  FaCog,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";

// Importing React hooks
import { useState, useEffect, useRef } from "react";

// Navbar component
const Navbar = () => {
  // Get user role and username from localStorage
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username") || "User";

  // Hook to navigate programmatically
  const navigate = useNavigate();

  // Hook to get current location for active link styling
  const location = useLocation();

  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // State for profile dropdown toggle (desktop)
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // State for profile dropdown toggle (mobile)
  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false);

  // Ref for mobile menu container
  const menuRef = useRef(null);

  // Ref for profile dropdown container
  const profileRef = useRef(null);

  // Logout function
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Function to check if the link is active
  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Navbar container */}
      <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-3 group">
                <div className="bg-gray-900 p-2 rounded-xl group-hover:scale-105 transition-transform duration-300">
                  <FaTools className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-3xl font-bold text-gray-900">
                    Smart<span className="text-blue-700">Services</span>
                  </span>
                  <div className="text-md text-gray-600 font-medium -mt-1">
                    Marketplace
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Guest links if not logged in */}
              {!role && (
                <>
                  <Link
                    to="/login"
                    className="px-6 py-2 rounded-lg font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-300"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-6 py-2 rounded-lg font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Get Started Free
                  </Link>
                </>
              )}

              {/* Logged in links */}
              {role && (
                <>
                  {/* Dashboard link */}
                  <Link
                    to={
                      role === "user"
                        ? "/user-dashboard"
                        : "/provider-dashboard"
                    }
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive(
                        role === "user"
                          ? "/user-dashboard"
                          : "/provider-dashboard"
                      )
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <MdDashboard className="w-4 h-4" />
                    <span className="font-medium">Dashboard</span>
                  </Link>

                  {/* Profile dropdown desktop */}
                  <div className="relative" ref={profileRef}>
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                    >
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#2563EB] text-white font-semibold shadow-md">
                        {username.charAt(0).toUpperCase()}
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">
                          {username}
                        </div>
                        <div className="text-xs text-gray-500 capitalize">
                          {role}
                        </div>
                      </div>
                      {isProfileOpen ? (
                        <FaChevronUp className="w-3 h-3 text-gray-500" />
                      ) : (
                        <FaChevronDown className="w-3 h-3 text-gray-500" />
                      )}
                    </button>

                    {/* Dropdown menu */}
                    {isProfileOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <div className="font-medium text-gray-900">
                            {username}
                          </div>
                          <div className="text-sm text-gray-500">
                            {role === "user"
                              ? "Customer Account"
                              : "Service Provider"}
                          </div>
                        </div>

                        <Link
                          to={
                            role === "user"
                              ? "/user-dashboard"
                              : "/provider-dashboard"
                          }
                          className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <FaUser className="w-4 h-4" />
                          <span>My Profile</span>
                        </Link>

                        <Link
                          to="/settings"
                          className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <FaCog className="w-4 h-4" />
                          <span>Settings</span>
                        </Link>

                        <div className="border-t border-gray-100 my-2"></div>

                        <button
                          onClick={logout}
                          className="flex items-center space-x-3 px-4 py-3 w-full text-left text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <FaSignOutAlt className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? (
                <FaTimes className="w-6 h-6" />
              ) : (
                <FaBars className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div
            ref={menuRef}
            className="lg:hidden bg-white border-t border-gray-200 shadow-xl"
          >
            <div className="px-4 py-3 space-y-1">
              {/* Guest mobile links */}
              {!role && (
                <>
                  <Link
                    to="/login"
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FaUser className="w-5 h-5" />
                    <span className="font-medium">Sign In</span>
                  </Link>
                  <Link
                    to="/register"
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow hover:shadow-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FaUser className="w-5 h-5" />
                    <span className="font-medium">Get Started</span>
                  </Link>
                </>
              )}

              {/* Logged in mobile links */}
              {role && (
                <>
                  <Link
                    to={
                      role === "user"
                        ? "/user-dashboard"
                        : "/provider-dashboard"
                    }
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-50 text-blue-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <MdDashboard className="w-5 h-5" />
                    <span className="font-medium">Dashboard</span>
                  </Link>

                  {/* User specific link */}
                  {role === "user" && (
                    <Link
                      to="/user/bookings"
                      className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-50 text-blue-600"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <FaClipboardList className="w-5 h-5" />
                      <span className="font-medium">My Bookings</span>
                    </Link>
                  )}

                  {/* Provider specific link */}
                  {role === "provider" && (
                    <Link
                      to="/add-service"
                      className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-green-50 text-green-600"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <FaPlus className="w-5 h-5" />
                      <span className="font-medium">Add Service</span>
                    </Link>
                  )}

                  {/* Mobile profile toggle */}
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <button
                      onClick={() =>
                        setIsMobileProfileOpen(!isMobileProfileOpen)
                      }
                      className="flex items-center justify-between w-full px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-700"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#2563EB] text-white font-semibold">
                          {username.charAt(0).toUpperCase()}
                        </div>
                        <div className="text-left">
                          <div className="font-medium">{username}</div>
                          <div className="text-xs text-gray-500 capitalize">
                            {role}
                          </div>
                        </div>
                      </div>
                      {isMobileProfileOpen ? (
                        <FaChevronUp className="w-4 h-4 text-gray-500" />
                      ) : (
                        <FaChevronDown className="w-4 h-4 text-gray-500" />
                      )}
                    </button>

                    {/* Mobile dropdown content */}
                    {isMobileProfileOpen && (
                      <div className="pl-12 pr-4 py-2 space-y-1 bg-gray-50 rounded-lg ml-4 mt-1">
                        <Link
                          to={
                            role === "user"
                              ? "/user-dashboard"
                              : "/provider-dashboard"
                          }
                          className="flex items-center space-x-3 px-3 py-2 rounded text-gray-700 hover:bg-white hover:text-blue-600"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <FaUser className="w-4 h-4" />
                          <span className="text-sm">My Profile</span>
                        </Link>

                        <Link
                          to="/settings"
                          className="flex items-center space-x-3 px-3 py-2 rounded text-gray-700 hover:bg-white hover:text-blue-600"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <FaCog className="w-4 h-4" />
                          <span className="text-sm">Settings</span>
                        </Link>

                        <div className="border-t border-gray-200 my-1"></div>

                        <button
                          onClick={() => {
                            logout();
                            setIsMenuOpen(false);
                          }}
                          className="flex items-center space-x-3 px-3 py-2 w-full text-left rounded text-red-600 hover:bg-white"
                        >
                          <FaSignOutAlt className="w-4 h-4" />
                          <span className="text-sm">Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;