import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function ActiveTutors() {
  const { user } = useAuth();
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check if user is admin
  if (!user || user.email !== 'singuluridurgaprasad92@gmail.com') {
    return <Navigate to="/auth" replace />;
  }

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setTutors([
        { id: 't1', name: 'Gnanesh', email: 'Gnanesh@example.com', subjects: ['Math', 'Physics'], rating: 4.8, status: 'active' },
        { id: 't2', name: 'Vardhan', email: 'Vardhan@example.com', subjects: ['English'], rating: 4.5, status: 'active' },
        { id: 't3', name: 'Chetan', email: 'Chetan@example.com', subjects: ['Chemistry'], rating: 4.2, status: 'inactive' },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const handleSuspend = (tutorId) => {
    setTutors(prev => prev.map(t => t.id === tutorId ? { ...t, status: 'suspended' } : t));
  };

  const handleViewProfile = (tutorId) => {
    const tutor = tutors.find(t => t.id === tutorId);
    if (tutor) {
      alert(`Tutor Profile:\nName: ${tutor.name}\nEmail: ${tutor.email}\nSubjects: ${tutor.subjects.join(', ')}\nRating: ${tutor.rating}\nStatus: ${tutor.status}`);
    }
  };

  return (
    <div className="admin-tutors">
      <h1>Active Tutors</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="tutors-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Subjects</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tutors.map(tutor => (
                <tr key={tutor._id || tutor.id || tutor.email}>
                  <td>{tutor.name || tutor.fullName || '—'}</td>
                  <td>{tutor.email}</td>
                  <td>{tutor.subjects?.join(', ')}</td>
                  <td>{tutor.rating || 'N/A'}</td>
                  <td>{tutor.status}</td>
                  <td>
                    <button className="btn-action" onClick={() => handleViewProfile(tutor._id || tutor.id)}>
                      View Profile
                    </button>
                    <button className="btn-action btn-danger" onClick={() => handleSuspend(tutor._id || tutor.id)}>
                      Suspend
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