import { useSelector } from "react-redux";
import { userState } from "../../redux/auth/AuthSlice";
import { Navigate } from "react-router-dom";

const ProtectRoute = ({ children, allowedRoles = [] }) => {
  const { user, token } = useSelector(userState);

  if (!token) {
    return <Navigate to={"/login"} replace />;
  }

  if (allowedRoles.includes(user?.role)) {
    return children;
  }

  return <h2>Page Not Found</h2>;
};

export default ProtectRoute;
