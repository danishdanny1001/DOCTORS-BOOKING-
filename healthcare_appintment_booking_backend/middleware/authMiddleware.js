const jwt = require("jsonwebtoken");

const verifyTokenAndRole = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(403).json({
          message: "Access denied. No token provided.",
          success: false,
        });
      }
      const token = authHeader.split(" ")[1];
      const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
      if (!allowedRoles.includes(decodedToken.role)) {
        return res.status(403).json({
          message: `Access denied. Allowed roles: ${allowedRoles.join(", ")}`,
          success: false,
        });
      }
      req.userId = decodedToken.userId;
      req.role = decodedToken.role;
      next();
    } catch (error) {
      res.status(500).json({
        message: error.message,
        success: false,
      });
    }
  };
};

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(403).json({
        message: "Access denied. No token provided.",
        success: false,
      });
    }

    const token = authHeader.split(" ")[1];
    const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
    req.userId = decodedToken.userId;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token has expired",
        success: false,
      });
    }
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token",
        success: false,
      });
    }
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

module.exports = { verifyTokenAndRole, verifyToken };
