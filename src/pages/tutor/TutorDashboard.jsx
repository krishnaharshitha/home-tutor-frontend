import React from 'react';
import { useAuth } from '../../context/AuthContext';

export default function TutorDashboard() {
  const { user } = useAuth();

  return (
    <div className="tutor-dashboard container section-padding">
      <section className="dashboard-header">
        <h1>Welcome back, {user?.name}!</h1>
        <p className="dashboard-subtitle">Manage your classes and schedule from here</p>
      </section>

      <div className="dashboard-grid">
        {/* Quick Stats */}
        <div className="dashboard-card">
          <h3>Quick Stats</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-value">0</span>
              <span className="stat-label">Active Students</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">0</span>
              <span className="stat-label">Classes This Week</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">₹0</span>
              <span className="stat-label">This Month</span>
            </div>
          </div>
        </div>

        {/* Upcoming Classes */}
        <div className="dashboard-card">
          <h3>Upcoming Classes</h3>
          <div className="upcoming-classes">
            <p className="empty-state">No upcoming classes scheduled</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-card">
          <h3>Recent Activity</h3>
          <div className="activity-feed">
            <p className="empty-state">No recent activity</p>
          </div>
        </div>
      </div>
    </div>
  );
}