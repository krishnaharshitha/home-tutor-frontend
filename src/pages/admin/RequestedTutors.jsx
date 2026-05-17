import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function RequestedTutors() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check if user is admin
  if (!user || user.email !== 'singuluridurgaprasad92@gmail.com') {
    return <Navigate to="/auth" replace />;
  }

  const handleApprove = (tutorId) => {
    setRequests(prev => prev.map(r => r.id === tutorId ? { ...r, status: 'approved' } : r));
  };

  const handleReject = (tutorId) => {
    setRequests(prev => prev.map(r => r.id === tutorId ? { ...r, status: 'rejected' } : r));
  };

  const fetchRequests = () => {
    setLoading(true);
    setTimeout(() => {
      setRequests([
        { id: 'r1', name: 'Vijaya Raju', email: 'vijay@example.com', subjects: ['Biology'], experience: '2 years', status: 'pending' },
        { id: 'r2', name: 'Nandhu', email: 'Nandhu@example.com', subjects: ['Math'], experience: '1 year', status: 'pending' },
      ]);
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="admin-requests">
      <h1>Tutor Requests</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="requests-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Subjects</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(request => (
                <tr key={request._id || request.id || request.email}>
                  <td>{request.name || request.fullName || '—'}</td>
                  <td>{request.email}</td>
                  <td>{request.subjects?.join(', ')}</td>
                  <td>{request.experience}</td>
                  <td>{request.status}</td>
                  <td>
                    <button 
                      className="btn-action btn-success" 
                      onClick={() => handleApprove(request._id || request.id)}
                    >
                      Approve
                    </button>
                    <button 
                      className="btn-action btn-danger"
                      onClick={() => handleReject(request._id || request.id)}
                    >
                      Reject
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