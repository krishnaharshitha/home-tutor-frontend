import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminRoute({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  // Strict check for admin access
  if (!user || !isAdmin || user.email !== 'singuluridurgaprasad92@gmail.com') {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
}