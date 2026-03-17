//in this we created protected route
//like some non authorized people cannot enter in this.
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Layout from "./Layout";

function ProtectedRoute({ children, role }) 
{
const { user } = useContext(AuthContext);
if (!user) return <Navigate to="/" />;
  if (role && user.role !== role && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }
  return <Layout>{children}</Layout>;
}
export default ProtectedRoute;
