import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/findTutors.css';
import '../styles/booking.css';

export default function Booking() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [tutorDetails, setTutorDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Check if we have state and tutor details
  if (!state) {
    // If no state, redirect immediately to find tutors
    navigate('/find-tutors');
    return null;
  }

  const { tutorId, tutorDetails: initialTutorDetails } = state;

  useEffect(() => {
    if (!tutorId || !initialTutorDetails) {
      setError('No tutor selected. Please select a tutor first.');
      setTimeout(() => navigate('/find-tutors'), 3000);
      return;
    }

    setTutorDetails(initialTutorDetails);
    setLoading(false);
  }, [tutorId, initialTutorDetails, navigate]);

  // Available time slots (demo data)
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleBooking = async (e) => {
    e.preventDefault();
    setError("");
    if (!user) {
      setError('Please log in to book a session');
      setTimeout(() => navigate('/auth', { state: { from: '/book' } }), 2000);
      return;
    }
    if (!selectedDate || !selectedTime) {
      setError('Please select both date and time');
      return;
    }
    if (!tutorDetails) {
      setError('Tutor details not found. Please try again.');
      setTimeout(() => navigate('/find-tutors'), 2000);
      return;
    }

    // Create booking details
    const bookingDetails = {
      tutorEmail: tutorDetails.email,
      userEmail: user.email,
      subject: tutorDetails.subject,
      date: selectedDate,
      time: selectedTime,
      amount: tutorDetails.hourlyRate || 500,
      status: 'PAID'
    };

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
    const url = `${API_BASE.replace(/\/$/, '')}/api/bookings`;

    try {
      // Optionally include auth token if backend requires it
      const token = localStorage.getItem('auth_token') || '';

      console.log('Booking request about to send', { url, bookingDetails, tokenPresent: !!token });

      if (!token) {
        // If your backend requires authentication, sending without token will be rejected.
        setError('You must be logged in to book. No auth token found. Please log in and try again.');
        return;
      }

      const res = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(bookingDetails),
      });

      // Try to parse response body (if any) for helpful error messages
      let bodyText = '';
      try {
        bodyText = await res.text();
      } catch (readErr) {
        console.error('Failed reading response body:', readErr);
      }

      // Log for debugging
      console.log('Booking POST', { url, status: res.status, ok: res.ok, body: bodyText });

      if (res.ok) {
        // parse saved booking returned by backend and navigate to payment page
        let saved;
        try {
          saved = await res.json();
        } catch (e) {
          console.warn('Failed to parse booking response JSON, falling back to local bookingDetails', e);
          saved = { ...bookingDetails };
        }
        navigate('/payment', { state: { bookingDetails: saved }, replace: true });
      } else {
        // try to extract server message
        let serverMessage = 'Booking failed. Please try again.';
        try {
          const parsed = JSON.parse(bodyText || '{}');
          serverMessage = parsed.message || parsed.error || bodyText || serverMessage;
        } catch (e) {
          serverMessage = bodyText || serverMessage;
        }
        setError(`Booking failed: ${serverMessage}`);
      }
    } catch (err) {
      console.error('Booking request error:', err);
      setError(`Booking failed: ${err.message || 'Network error'}`);
    }
  };

  if (loading) {
    return (
      <div className="booking-page">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="booking-page">
        <div className="booking-container">
          <div className="error-card">
            <div className="error-message">{error}</div>
            <p>You will be redirected to the tutors page...</p>
            <button 
              className="btn outline" 
              onClick={() => navigate('/find-tutors')}
              style={{ marginTop: '20px' }}
            >
              Go Back Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <header className="booking-header">
          <h1>Book Your Session</h1>
          <p className="muted">Schedule a class with your selected tutor</p>
        </header>

        <div className="booking-card">
          <div className="tutor-details">
            <h2>Tutor Details</h2>
            <div className="details-grid">
              <div className="detail-item">
                <span className="label">Name:</span>
                <span className="value">{tutorDetails?.name}</span>
              </div>
              <div className="detail-item">
                <span className="label">Subject:</span>
                <span className="value">{tutorDetails?.subject}</span>
              </div>
              <div className="detail-item">
                <span className="label">Rate:</span>
                <span className="value">₹{tutorDetails?.hourlyRate || 500}/hour</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleBooking} className="booking-form">
            <div className="form-group">
              <label htmlFor="date">Select Date</label>
              <input
                type="date"
                id="date"
                min={new Date().toISOString().split('T')[0]}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Select Time</label>
              <div className="time-slots">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="booking-actions">
              <button type="submit" className="btn primary" disabled={!selectedDate || !selectedTime}>
                Proceed to Payment
              </button>
              <button type="button" className="btn outline" onClick={() => navigate(-1)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
