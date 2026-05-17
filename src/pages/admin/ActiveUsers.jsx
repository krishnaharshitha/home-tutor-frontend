import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function ActiveUsers() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check if user is admin
  if (!user || user.email !== 'singuluridurgaprasad92@gmail.com') {
    return <Navigate to="/auth" replace />;
  }

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setUsers([
        { id: 'u1', name: 'Durga Prasad', email: 'durgaprasad@example.com', role: 'user', status: 'active' },
        { id: 'u2', name: 'Harshitha', email: 'harshitha@example.com', role: 'user', status: 'active' },
        { id: 'u3', name: 'Vardhan', email: 'vardhan@example.com', role: 'user', status: 'inactive' },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const handleViewDetails = (userId) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      alert(`User Details:\nName: ${user.name}\nEmail: ${user.email}\nRole: ${user.role}\nStatus: ${user.status}`);
    }
  };

  return (
    <div className="admin-users">
      <h1>Active Users</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id || user.id || user.email}>
                  <td>{user.name || user.fullName || '—'}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.status}</td>
                  <td>
                    <button className="btn-action" onClick={() => handleViewDetails(user._id || user.id)}>
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}