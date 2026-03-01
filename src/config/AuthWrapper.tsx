import { Navigate, Outlet, useLocation } from "react-router";


const AuthWrapper = () => {
  const location = useLocation();
  const token = localStorage.getItem('token');
  const currentPath = location.pathname;


  if (!token) {
    return <Navigate to="login" replace state={{ from: location }} />;
  }


  if (currentPath === '/') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default AuthWrapper;
