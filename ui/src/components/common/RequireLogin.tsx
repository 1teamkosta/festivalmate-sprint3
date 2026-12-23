import { Navigate, Outlet } from "react-router";

function RequireLogin() {
  if (!sessionStorage.__au__) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
export default RequireLogin;