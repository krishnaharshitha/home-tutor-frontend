import React from 'react';
import { useAuth } from '../../context/AuthContext';

export default function TutorProfile() {
  const { user } = useAuth();

  return (
    <div className="tutor-page container section-padding">
      <h1>Profile Settings</h1>
      <div className="dashboard-card">
        <div className="profile-info">
          <div className="profile-field">
            <label>Name</label>
            <p>{user?.name}</p>
          </div>
          <div className="profile-field">
            <label>Email</label>
            <p>{user?.email}</p>
          </div>
          <div className="profile-field">
            <label>Role</label>
            <p>{user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}