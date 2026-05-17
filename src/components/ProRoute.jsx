import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProRoute({ children }) {
  const { user, loading, isPro } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  // Check for both authentication and Pro status
  if (!user || !isPro) {
    return <Navigate to="/pricing" state={{ from: location }} replace />;
  }

  return children;
}