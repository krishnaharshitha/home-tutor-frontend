import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { sendEmail } from '../utils/emailService';
import '../styles/payment.css';

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [processingStep, setProcessingStep] = useState(null);

  // Check if user is logged in and has email
  useEffect(() => {
    if (!user) {
      navigate('/auth', { state: { from: location } });
      return;
    }
    if (!user.email) {
      setError('User email not found. Please log out and log in again.');
    }
  }, [user, navigate, location]);

  // Get booking details from location state
  const bookingDetails = location.state?.bookingDetails;

  // If no booking details, redirect to find tutors
  if (!bookingDetails) {
    navigate('/find-tutors');
    return null;
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Generate a unique meeting link
      const meetingId = Math.random().toString(36).substring(7);
      const meetingLink = `https://meet.google.com/${meetingId}`;

      // Simulate payment processing
      setProcessingStep('payment');
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate payment processing

      // Simulate booking creation
      setProcessingStep('booking');
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate booking creation

      // Prepare for email sending
      setProcessingStep('email');

      try {
        // Validate user email
        if (!user?.email) {
          console.error('User email missing:', user);
          throw new Error('User email not found. Please make sure you are properly logged in.');
        }

        // Log the current user state
        console.log('Current user:', user);

        const emailjsTemplateParams = {
          to_email: user.email.trim(),  // Ensure email has no whitespace
          to_name: user.name || 'Student',
          tutor_name: bookingDetails.tutorName,
          subject: bookingDetails.subject,
          date: bookingDetails.date,
          time: bookingDetails.time,
          duration: String(bookingDetails.duration || '60'),
          amount: String(bookingDetails.amount || '600'),
          meeting_link: meetingLink,
          reply_to: user.email.trim()  // Add reply_to field
        };

        // Log the email parameters
        console.log('Email parameters:', emailjsTemplateParams);

        console.log('Attempting to send booking confirmation email...');
        console.log('Email parameters:', emailjsTemplateParams);

        const emailResponse = await sendEmail(emailjsTemplateParams);
        
        if (!emailResponse.success) {
          console.error('Email sending failed:', emailResponse.message);
          throw new Error(emailResponse.message);
        }
        
        console.log('Booking confirmation email sent successfully');
      } catch (emailError) {
        console.error('Failed to send booking confirmation email:', emailError);
        // Show error but don't block booking completion
        setError('Booking confirmed, but we could not send the confirmation email. Please contact support.');
      }

      // Update state to show success
      setSuccess(true);
      setProcessingStep('complete');

      // Create booking payload with meeting link and status
      const booking = {
        ...bookingDetails,
        meetingLink,
        status: 'confirmed',
        updatedAt: new Date().toISOString()
      };

      // Try to update booking on backend if an id exists (best-effort)
      try {
        const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
        const token = localStorage.getItem('auth_token') || '';
        if (bookingDetails && bookingDetails.id) {
          const updateUrl = `${API_BASE.replace(/\/$/, '')}/api/bookings/${bookingDetails.id}`;
          const updateRes = await fetch(updateUrl, {
            method: 'PUT',
            mode: 'cors',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { 'Authorization': `Bearer ${token}` } : {})
            },
            body: JSON.stringify(booking),
          });

          if (!updateRes.ok) {
            const txt = await updateRes.text();
            console.warn('Failed to update booking on backend:', updateRes.status, txt);
            // Not blocking: still proceed
            setError('Booking confirmed locally but failed to update server record.');
          } else {
            console.log('Booking updated on server');
          }
        } else {
          // No id provided; optionally POST a new booking (skip to avoid duplicates)
          console.warn('No booking id present; server update skipped to avoid duplicate records.');
        }
      } catch (updErr) {
        console.error('Error updating booking on server:', updErr);
        setError('Booking confirmed locally but server update failed.');
      }

      // Store booking in localStorage for demo/backwards compatibility
      const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      localStorage.setItem('bookings', JSON.stringify([...existingBookings, booking]));

      // Payment processing complete - navigate after delay
      setTimeout(() => {
        navigate('/find-tutors', { 
          state: { 
            bookingSuccess: true,
            message: 'Booking confirmed! Class details have been sent to your email.',
            booking
          }
        });
      }, 2000);

    } catch (err) {
      console.error('Payment processing error:', err);
      setProcessingStep(null);
      setError(err.message || 'Payment failed. Please try again.');
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div className="payment-card">
          <div className="payment-header">
            <h1>Confirm Booking</h1>
            <p>Complete your payment to confirm your class booking</p>
          </div>

          {error && (
            <div className="error-message">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}

          <div className="booking-details">
            <h2>Booking Summary</h2>
            <div className="details-grid">
              <div className="detail-item">
                <span className="label">Subject:</span>
                <span className="value">{bookingDetails.subject}</span>
              </div>
              <div className="detail-item">
                <span className="label">Tutor:</span>
                <span className="value">{bookingDetails.tutorName}</span>
              </div>
              <div className="detail-item">
                <span className="label">Date:</span>
                <span className="value">{new Date(bookingDetails.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
              <div className="detail-item">
                <span className="label">Time:</span>
                <span className="value">{bookingDetails.time}</span>
              </div>
              <div className="detail-item">
                <span className="label">Duration:</span>
                <span className="value">{bookingDetails.duration} minutes</span>
              </div>
            </div>

            <div className="price-summary">
              <div className="price-item">
                <span>Session Fee</span>
                <span>₹{bookingDetails.amount}</span>
              </div>
              <div className="price-item">
                <span>Platform Fee</span>
                <span>₹0</span>
              </div>
              <div className="price-item total">
                <span>Total Amount</span>
                <span>₹{bookingDetails.amount}</span>
              </div>
            </div>
          </div>

          {loading && (
            <div className="processing-steps">
              <div className={`step ${processingStep === 'payment' ? 'active' : ''} ${processingStep === 'booking' || processingStep === 'email' || processingStep === 'complete' ? 'completed' : ''}`}>
                <div className="step-icon">💳</div>
                <div className="step-text">Processing Payment</div>
              </div>
              <div className={`step ${processingStep === 'booking' ? 'active' : ''} ${processingStep === 'email' || processingStep === 'complete' ? 'completed' : ''}`}>
                <div className="step-icon">📝</div>
                <div className="step-text">Confirming Booking</div>
              </div>
              <div className={`step ${processingStep === 'email' ? 'active' : ''} ${processingStep === 'complete' ? 'completed' : ''}`}>
                <div className="step-icon">📧</div>
                <div className="step-text">Sending Confirmation</div>
              </div>
            </div>
          )}

          {success ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h3>Booking Confirmed!</h3>
              <p>Check your email for class details</p>
            </div>
          ) : (
            <>
              <div className="payment-demo-notice">
                <i className="fas fa-info-circle"></i>
                <p>This is a demo payment page. Click "Pay Now" to simulate payment.</p>
              </div>

              <button 
                onClick={handlePayment}
                className={`payment-submit ${loading ? 'loading' : ''}`}
                disabled={loading || success}
              >
                {loading ? (
                  <span className="loading-spinner"></span>
                ) : (
                  <>
                    <span className="payment-icon">💳</span>
                    Pay ₹{bookingDetails.amount}
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}