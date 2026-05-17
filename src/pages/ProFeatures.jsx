import React from 'react';
import '../styles/pro.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProFeatures() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isPro } = useAuth();
  
  // Redirect to pricing if not pro
  React.useEffect(() => {
    if (isAuthenticated && !isPro) {
      navigate('/pricing');
    }
  }, [isPro, isAuthenticated, navigate]);

  return (
    <div className="pro-page">
      <div className="pro-hero">
        <div className="pro-hero-inner">
          <h1>Welcome to Pro</h1>
          <p className="lead">Enjoy curated programming courses, priority tutors, quick responses, and exclusive live sessions.</p>
          <div className="pro-cta-row">
            <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Home</button>
            <button className="btn btn-outline" onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })}>Explore Features</button>
          </div>
        </div>
      </div>

      <section className="pro-content">
        <div className="pro-grid">
          <article className="pro-card rich">
            <h3>Programming Courses</h3>
            <p>Curated paths for Python, JavaScript, Java and more — project-based learning with quizzes and notes.</p>
            <ul>
              <li>Structured tracks (Beginner → Advanced)</li>
              <li>Downloadable assignments & solutions</li>
              <li>Certificate of completion</li>
            </ul>
          </article>

          <article className="pro-card rich">
            <h3>Priority Booking & Quick Response</h3>
            <p>Get matched with top-rated tutors faster and receive prioritized support for scheduling.</p>
            <ul>
              <li>Express tutor search</li>
              <li>Faster message routing</li>
              <li>Higher placement in tutor lists</li>
            </ul>
          </article>

          <article className="pro-card rich">
            <h3>High-Rated Tutors</h3>
            <p>Access a hand-picked list of highly rated tutors with proven track records.</p>
            <ul>
              <li>Top 5% tutors highlighted</li>
              <li>Verified reviews and sample recordings</li>
              <li>Priority booking slots</li>
            </ul>
          </article>

          <article className="pro-card rich">
            <h3>YouTube Sessions & Playlists</h3>
            <p>Exclusive playlists and live session bookmarks from top educational channels curated for Pro members.</p>
            <ul>
              <li>Curated playlists per topic</li>
              <li>Recorded live sessions from partner channels</li>
              <li>Watchlist & notes</li>
            </ul>
          </article>
        </div>

        <div className="pro-welcome">
          <h4>Account</h4>
          <p>Signed in as: <strong>{user?.email || '—'}</strong></p>
          <p>Your Pro benefits are now active. Start a session or explore courses.</p>
          <div className="pro-actions">
            <button className="btn btn-primary" onClick={() => navigate('/find-tutors')}>Find a Tutor</button>
            <button className="btn btn-outline" onClick={() => navigate('/pricing')}>Manage Plan</button>
          </div>
        </div>
      </section>
    </div>
  );
}
