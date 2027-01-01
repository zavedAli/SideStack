import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';

function ProtectedRoute({ children, role }) {
  const { user, isInitializing, isAuthenticated } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-sm text-slate-600">
        Checking session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role && user.role !== role) {
    const fallback =
      user.role === 'founder' ? '/dashboard/founder' : '/dashboard/professional';
    return <Navigate to={fallback} replace />;
  }

  return children;
}

export default ProtectedRoute;
