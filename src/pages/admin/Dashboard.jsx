import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ users: null, tutors: null, requests: null });
  const [loading, setLoading] = useState(true);

  // Check if user is admin
  if (!user || user.email !== 'singuluridurgaprasad92@gmail.com') {
    return <Navigate to="/auth" replace />;
  }

  useEffect(() => {
    // Demo data for admin dashboard
    setLoading(true);
    setTimeout(() => {
      setCounts({ users: 12, tutors: 5, requests: 3 });
      setLoading(false);
    }, 500); // Simulate loading delay
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="admin-stats">
        <div className="stat-card">
          <h3>Active Users</h3>
          <div className="stat-value">{loading ? 'loading...' : (counts.users ?? '—')}</div>
        </div>
        <div className="stat-card">
          <h3>Active Tutors</h3>
          <div className="stat-value">{loading ? 'loading...' : (counts.tutors ?? '—')}</div>
        </div>
        <div className="stat-card">
          <h3>Requested Tutors</h3>
          <div className="stat-value">{loading ? 'loading...' : (counts.requests ?? '—')}</div>
        </div>
      </div>
    </div>
  );
}