// Middleware factory to allow access based on user roles
const authorizeRoles = (...roles) => {
  // Returning middleware function with access to request and response
  return (req, res, next) => {
    // Checking if logged-in user's role is allowed for this route
    if (!roles.includes(req.user.role)) {
      // Sending forbidden response if role is not authorized
      return res
        .status(403)
        .json({ message: "Access denied for this role" });
    }

    // Allowing request to continue if role is authorized
    next();
  };
};

// Exporting role-based authorization middleware
export default authorizeRoles;
