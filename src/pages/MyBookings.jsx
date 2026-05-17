import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/bookings.css';

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user || !user.email) {
        setBookings([]);
        setLoading(false);
        return;
      }

      // Try to populate from localStorage immediately so the UI doesn't flash
      // a loading placeholder when the user navigates to this page after booking.
      try {
        const existing = JSON.parse(localStorage.getItem('bookings') || '[]');
        const filtered = Array.isArray(existing)
          ? existing.filter(b => (b.userEmail && b.userEmail === user.email) || (b.user && b.user.email === user.email))
          : [];
        if (filtered.length > 0) {
          setBookings(filtered);
          // keep loading=false to avoid flicker; we'll update once network fetch completes
          setLoading(false);
        } else {
          // show loading only when there's no cached data
          setLoading(true);
        }
      } catch (e) {
        setLoading(true);
      }
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
      const token = localStorage.getItem('auth_token') || '';

      // Try to fetch from backend first (best-effort)
      try {
        const url = `${API_BASE.replace(/\/$/, '')}/api/bookings?userEmail=${encodeURIComponent(user.email)}`;
        const res = await fetch(url, {
          method: 'GET',
          mode: 'cors',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {})
          }
        });

        if (res.ok) {
          const data = await res.json();
          // Expecting an array of bookings
          if (Array.isArray(data)) {
            setBookings(data);
            setLoading(false);
            return;
          }
          // If backend returns an object wrapper { data: [...] }
          if (data && Array.isArray(data.data)) {
            setBookings(data.data);
            setLoading(false);
            return;
          }
        } else {
          console.warn('Bookings fetch returned non-OK status', res.status);
        }
      } catch (err) {
        console.warn('Bookings fetch failed, falling back to localStorage', err);
      }

      // Fallback: read bookings from localStorage (booking flow stores bookings there)
      try {
        const existing = JSON.parse(localStorage.getItem('bookings') || '[]');
        const filtered = Array.isArray(existing)
          ? existing.filter(b => (b.userEmail && b.userEmail === user.email) || (b.user && b.user.email === user.email))
          : [];
        setBookings(filtered);
      } catch (e) {
        console.error('Failed to read bookings from localStorage', e);
        setBookings([]);
      }

      // Ensure loading is cleared after fallbacks
      setLoading(false);
    };

    fetchBookings();
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'var(--accent-start)';
      case 'completed':
        return '#10B981';
      case 'cancelled':
        return '#EF4444';
      default:
        return 'var(--muted)';
    }
  };

  if (loading) {
    return (
      <div className="bookings-container">
        <div className="loading">Loading your bookings...</div>
      </div>
    );
  }

  return (
    <div className="bookings-container">
      <h1>My Bookings</h1>
      <div className="bookings-grid">
        {bookings.map((booking, idx) => (
          <div key={booking.id} className="booking-card" style={{['--i']: idx}}>
            <div className="booking-tutor-info">
              <img src={booking.image} alt={booking.tutorName} className="tutor-image" />
              <div className="tutor-details">
                <h3>{booking.tutorName}</h3>
                <p className="subject">{booking.subject}</p>
              </div>
            </div>
            <div className="booking-details">
              <div className="detail-row">
                <span className="label">Date:</span>
                <span className="value">{new Date(booking.date).toLocaleDateString()}</span>
              </div>
              <div className="detail-row">
                <span className="label">Time:</span>
                <span className="value">{booking.time}</span>
              </div>
              <div className="detail-row">
                <span className="label">Duration:</span>
                <span className="value">{booking.duration}</span>
              </div>
              <div className="detail-row">
                <span className="label">Status:</span>
                <span 
                  className="value status"
                  style={{ color: getStatusColor(booking.status) }}
                >
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
              </div>
            </div>
            <div className="booking-actions">
              {booking.status === 'upcoming' && (
                <>
                  <button className="btn primary">Join Class</button>
                  <button className="btn outline">Cancel</button>
                </>
              )}
              {booking.status === 'completed' && (
                <button className="btn secondary">Leave Review</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}