import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

export default function PrivateRoute({ children }) {
  if (!isAuthenticated(localStorage)) {
    return <Navigate to="/" />;
  }

  return children;
}
