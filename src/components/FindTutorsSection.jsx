import React, { useMemo, useState } from 'react';
import '../styles/pro.css';
import '../styles/findTutors.css';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import ResumeButton from './ResumeButton';

const REGULAR_TUTORS = [
  {
    id: 1,
    name: 'Dr. Priya Sharma',
    subject: 'Chemistry',
    bio: 'PhD in Chemistry, 8+ years teaching experience. Specializes in organic chemistry and JEE preparation.',
    rating: 4.8,
    price: 800,
    experience: 8,
    location: 'Hyderabad',
    tags: ['Chemistry', 'JEE', 'NEET'],
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    subject: 'Physics',
    bio: 'M.Sc in Physics, experienced in teaching mechanics and electromagnetics. Clear and patient teaching style.',
    rating: 4.7,
    price: 750,
    experience: 6,
    location: 'Bangalore',
    tags: ['Physics', 'JEE', 'Mechanics'],
    img: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: 3,
    name: 'Anjali Desai',
    subject: 'Mathematics',
    bio: 'Mathematics expert with focus on algebra and calculus. Makes complex concepts simple.',
    rating: 4.9,
    price: 900,
    experience: 7,
    location: 'Mumbai',
    tags: ['Mathematics', 'Calculus', 'Algebra'],
    img: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    subject: 'English',
    bio: 'IELTS trainer and English language specialist. Expert in grammar and communication skills.',
    rating: 4.8,
    price: 700,
    experience: 5,
    location: 'Delhi',
    tags: ['English', 'IELTS', 'Grammar'],
    img: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: 5,
    name: 'Dr. Arjun Reddy',
    subject: 'Biology',
    bio: 'MBBS, specialized in teaching human anatomy and physiology. NEET preparation expert.',
    rating: 4.9,
    price: 1000,
    experience: 10,
    location: 'Chennai',
    tags: ['Biology', 'NEET', 'Medical'],
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    verified: true
  }
];

const PRO_TUTORS = [
  {
    id: 6,
    name: 'Alex Kumar',
    subject: 'Data Structures & Algorithms',
    bio: 'Ex-Google Tech Lead, PhD in Computer Science. Expert in competitive programming and system design. Creator of AlgoMaster course series.',
    rating: 4.95,
    price: 2500,
    experience: 12,
    location: 'Bangalore',
    tags: ['DSA', 'FAANG Prep', 'System Design'],
    img: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=400',
    verified: true,
    pro: true,
    achievements: ['Ex-Google', 'PhD CS', '500+ Students']
  },
  {
    id: 7,
    name: 'Neha Gupta',
    subject: 'Full Stack Development',
    bio: 'Senior Software Architect at Microsoft. Specialized in scalable web applications and cloud architecture. Lead instructor at CodeCamp.',
    rating: 4.9,
    price: 2000,
    experience: 8,
    location: 'Pune',
    tags: ['MERN Stack', 'AWS', 'System Design'],
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    verified: true,
    pro: true,
    achievements: ['Microsoft Architect', 'AWS Certified', '300+ Students']
  },
  {
    id: 8,
    name: 'David Chen',
    subject: 'Machine Learning & AI',
    bio: 'AI Research Scientist at DeepMind. PhD in Machine Learning from Stanford. Author of "Deep Learning Mastery" course.',
    rating: 4.95,
    price: 3000,
    experience: 10,
    location: 'Hyderabad',
    tags: ['Deep Learning', 'PyTorch', 'Computer Vision'],
    img: 'https://images.unsplash.com/photo-1567515004624-219c11d31f2e?auto=format&fit=crop&q=80&w=400',
    verified: true,
    pro: true,
    achievements: ['DeepMind Scientist', 'Stanford PhD', '1000+ Students']
  },
  {
    id: 9,
    name: 'Sarah Miller',
    subject: 'iOS Development',
    bio: 'Former Apple Engineer. Expertise in SwiftUI and iOS architecture. Creator of top-rated iOS development courses on Udemy.',
    rating: 4.9,
    price: 2800,
    experience: 9,
    location: 'Bangalore',
    tags: ['Swift', 'SwiftUI', 'iOS Architecture'],
    img: 'https://images.unsplash.com/photo-1580894732930-0babd100d356?auto=format&fit=crop&q=80&w=400',
    verified: true,
    pro: true,
    topRated: true,
    achievements: ['Ex-Apple', 'iOS Expert', '200+ Apps Shipped']
  },
  {
    id: 10,
    name: 'Raj Patel',
    subject: 'Blockchain Development',
    bio: 'Blockchain Architect at Ethereum Foundation. Smart contract expert. Founded two successful Web3 startups.',
    rating: 4.85,
    price: 3500,
    experience: 7,
    location: 'Mumbai',
    tags: ['Ethereum', 'Solidity', 'Web3'],
    img: 'https://images.unsplash.com/photo-1590086782957-93c06ef21604?auto=format&fit=crop&q=80&w=400',
    verified: true,
    pro: true,
    achievements: ['ETH Foundation', '2x Founder', '$10M+ TVL']
  },
  {
    id: 11,
    name: 'Emily Zhang',
    subject: 'Cloud Architecture',
    bio: 'Principal Cloud Architect at AWS. Expert in serverless and microservices. Speaker at AWS re:Invent.',
    rating: 4.9,
    price: 3200,
    experience: 11,
    location: 'Bangalore',
    tags: ['AWS', 'Microservices', 'DevOps'],
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400',
    verified: true,
    pro: true,
    achievements: ['AWS Principal', 'Tech Speaker', '50+ Solutions']
  }
];

function IconStar({ filled }){
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? '#ffb020' : 'none'} stroke="#ffb020" strokeWidth="1" aria-hidden>
      <path d="M12 17.3L18.2 21l-1.6-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2l5.4 4.7L5.8 21z" />
    </svg>
  );
}

function Stars({ rating=0 }){
  const full = Math.floor(rating);
  return (
    <div className="ft-stars" aria-hidden>
      {Array.from({length:5}).map((_,i) => <IconStar key={i} filled={i < full} />)}
      <span className="ft-rating-num">{rating.toFixed(1)}</span>
    </div>
  );
}

function ProfileModal({ tutor, onClose, onBook }){
  if(!tutor) return null;
  return (
    <div className="ft-modal-backdrop" role="dialog" aria-modal="true">
      <div className="ft-modal">
        <button className="ft-modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="ft-modal-content">
          <img src={tutor.img} alt={tutor.name} className="ft-modal-avatar" />
          <div className="ft-modal-body">
            <h2>{tutor.name} {tutor.verified && <span className="verified">✔</span>}</h2>
            <p className="muted">{tutor.subject} • {tutor.experience} yrs • {tutor.location}</p>
            <Stars rating={tutor.rating} />
            <p className="ft-modal-bio">{tutor.bio}</p>
            <div className="ft-modal-actions">
              <button className="btn primary full-width" onClick={() => onBook(tutor)}>Book a trial</button>
              <div className="button-group">
                <button className="btn secondary" onClick={() => window.location.href = `tel:+1-555-00${tutor.id}`}>Call</button>
                <ResumeButton tutor={tutor} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FindTutorsSection(){
  const [q, setQ] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(6);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isPro } = useAuth();
  
  const [successMessage, setSuccessMessage] = useState(location.state?.message || '');

  // Show all tutors to regular users; pro users see a focused list (pro + topRated)
  // Show different tutor lists based on user type
  const tutors = isPro ? PRO_TUTORS : REGULAR_TUTORS;

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return tutors.filter(t => {
      if(ql){
        const hay = (t.name + ' ' + t.subject + ' ' + t.bio + ' ' + (t.tags||[]).join(' ')).toLowerCase();
        if(!hay.includes(ql)) return false;
      }
      if(filterSubject && !t.subject.toLowerCase().includes(filterSubject.toLowerCase())) return false;
      if(filterLocation && !t.location.toLowerCase().includes(filterLocation.toLowerCase())) return false;
      if(minRating && t.rating < minRating) return false;
      return true;
    });
  }, [q, filterSubject, filterLocation, minRating, tutors]);

  const onBook = (tutor) => {
    if (!isAuthenticated) {
      navigate('/auth', { state: { from: '/find-tutors' } });
      return;
    }

    // Authenticated: go to booking flow with full tutor details
    navigate('/book', { 
      state: { 
        tutorId: tutor.id,
        tutorDetails: {
          id: tutor.id,
          name: tutor.name,
          subject: tutor.subject,
          hourlyRate: tutor.price,
          image: tutor.img,
          rating: tutor.rating,
          experience: tutor.experience,
          location: tutor.location,
          bio: tutor.bio
        }
      } 
    });
  };

  return (
    <div className="ft-root">
      <div className="ft-container">
        <header className="ft-hero">
          <div className="ft-hero-inner">
            <h1>Discover exceptional tutors</h1>
            <p className="muted">Handpicked profiles, transparent pricing, and instant booking. Find your perfect learning match.</p>
          </div>
        </header>

        <section className="ft-controls">
          <div className="ft-search">
            <input aria-label="Search tutors" value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, subject or topic" />
            <input aria-label="Location" value={filterLocation} onChange={e => setFilterLocation(e.target.value)} placeholder="Location or 'online'" />
            <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
              <option value="">All subjects</option>
              <option>Mathematics</option>
              <option>Physics</option>
              <option>Chemistry</option>
              <option>English</option>
              <option>Biology</option>
            </select>
            <select value={minRating} onChange={e => setMinRating(Number(e.target.value))}>
              <option value={0}>Any rating</option>
              <option value={4}>4+</option>
              <option value={4.5}>4.5+</option>
            </select>
            <button className="btn primary" onClick={() => setVisible(6)}>Apply</button>
          </div>
        </section>

        <main className="ft-main">
          <div className="ft-meta">{filtered.length} tutors • Showing {Math.min(visible, filtered.length)} of {filtered.length}</div>

          <div className="ft-grid">
            {filtered.slice(0, visible).map((t,i) => (
              <article 
                key={t.id} 
                className="ft-card" 
                style={{animationDelay: `${i * 60}ms`}}
                data-pro={t.pro || undefined}
              >
                {t.pro && <span className="pro-tutor-badge">PRO</span>}
                <div className="ft-card-media">
                  <div className="ft-avatar-wrap">
                    <img src={t.img} alt={t.name} />
                  </div>
                </div>
                <div className="ft-card-body">
                  <div className="ft-card-header">
                    <div>
                      <h3>{t.name}</h3>
                      <div className="muted small">{t.subject} • {t.experience} yrs</div>
                    </div>
                    <div className="ft-price">₹{t.price}/hr</div>
                  </div>
                  <p className="ft-card-bio">{t.bio}</p>
                  
                  {t.pro && t.achievements && (
                    <div className="pro-achievements">
                      {t.achievements.map((achievement, idx) => (
                        <span key={idx} className="achievement-badge">
                          <i className="fas fa-trophy"></i>
                          {achievement}
                        </span>
                      ))}
                    </div>
                  )}

                  {t.pro && t.tags && (
                    <div style={{ marginTop: '8px' }}>
                      {t.tags.map((tag, idx) => (
                        <span key={idx} className="specialization-tag">{tag}</span>
                      ))}
                    </div>
                  )}

                  <div className="ft-card-footer">
                    <div className="pro-rating">
                      <Stars rating={t.rating} />
                      <span>({t.rating})</span>
                    </div>
                    <div className="ft-actions">
                      <button className="btn outline" onClick={() => setSelected(t)}>Profile</button>
                      <button className="btn primary" onClick={() => onBook(t)}>Book</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visible < filtered.length && (
            <div className="ft-load-more"><button className="btn" onClick={() => setVisible(v => v + 6)}>Load more</button></div>
          )}
        </main>
      </div>

      {selected && <ProfileModal tutor={selected} onClose={() => setSelected(null)} onBook={onBook} />}
    </div>
  );
}