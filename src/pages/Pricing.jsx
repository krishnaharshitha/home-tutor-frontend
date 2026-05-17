import React, { useState } from 'react';
import '../styles/pricing.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Pricing() {
  const [billing, setBilling] = useState('monthly');
  const navigate = useNavigate();
  const { isAuthenticated, user, setIsPro } = useAuth();
  const [showProModal, setShowProModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [message, setMessage] = useState(null);

  const plans = [
    {
      id: 'basic',
      name: 'Starter',
      priceMonthly: 0,
      priceYearly: 0,
      desc: 'Perfect for students getting started',
      features: [
        'Access to tutor search',
        'Basic lesson scheduling',
        'Community support'
      ],
      cta: 'Get Started'
    },
    {
      id: 'pro',
      name: 'Pro',
      priceMonthly: 19,
      priceYearly: 159,
      desc: 'For committed learners and regular sessions',
      features: [
        'Unlimited messaging',
        'Priority booking and quick responses',
        'Access to programming courses & curated tracks',
        'High-rated tutors priority list',
        'YouTube sessions & playlists from top channels',
        'Progress tracking & reports',
        'Discounts on packages'
      ],
      cta: 'Choose Pro',
      featured: true
    },
    {
      id: 'tutor',
      name: 'Tutor',
      priceMonthly: 29,
      priceYearly: 249,
      desc: 'Tools & visibility for tutors to grow',
      features: [
        'List classes & accept students',
        'Advanced profile & portfolio',
        'Secure payouts',
        'Tutor analytics'
      ],
      cta: 'Become a Tutor'
    }
  ];

  return (
    <div className="pricing-page">
      <header className="pricing-hero">
        <div className="hero-inner">
          <h1 className="hero-title">Flexible pricing for every learner & tutor</h1>
          <p className="hero-sub">Choose a plan that fits your goals — try free or upgrade for premium features and support.</p>

          <div className="billing-toggle" role="tablist" aria-label="Billing options">
            <span className={`billing-pill ${billing === 'monthly' ? 'active' : ''}`} onClick={() => setBilling('monthly')}>Monthly</span>
            <span className={`billing-pill ${billing === 'yearly' ? 'active' : ''}`} onClick={() => setBilling('yearly')}>Yearly <small className="savings">Save up to 30%</small></span>
          </div>
        </div>
      </header>

      <section className="plans-wrapper">
        <div className="plans-grid">
          {plans.map(plan => (
            <article key={plan.id} className={`plan-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <div className="badge">Most popular</div>}
              <div className="plan-top">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.desc}</p>
              </div>

              <div className="plan-price">
                <div className="price-amount">
                  {billing === 'monthly' ? (
                    plan.priceMonthly === 0 ? <span className="free">Free</span> : <>${plan.priceMonthly}<span className="period">/mo</span></>
                  ) : (
                    plan.priceYearly === 0 ? <span className="free">Free</span> : <>${plan.priceYearly}<span className="period">/yr</span></>
                  )}
                </div>
              </div>

              <ul className="plan-features">
                {plan.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>

              <div className="plan-cta">
                <button
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => {
                    // Tutor flow
                    if (plan.id === 'tutor') {
                      navigate('/become-a-tutor', { state: { from: '/pricing' } });
                      return;
                    }

                    // Pro flow: open payment modal if authenticated, else go to auth
                    if (plan.id === 'pro') {
                      if (!isAuthenticated) navigate('/auth', { state: { from: '/pricing' } });
                      else {
                        setSelectedPlan(plan);
                        setShowProModal(true);
                        setMessage(null);
                      }
                      return;
                    }

                    // Basic/free flow
                    if (!isAuthenticated) navigate('/auth', { state: { from: '/pricing' } });
                    else navigate('/find-tutors');
                  }}
                >
                  {plan.cta}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="pricing-notes">
          <h4>Everything included</h4>
          <p>All paid plans include a 14-day free trial, secure payments, and responsive customer support. Annual plans are billed once per year and include a discount vs. monthly billing.</p>
        </div>
      </section>

      {/* Pro payment modal */}
      {showProModal && selectedPlan && (
        <div className="pro-modal-backdrop" onClick={() => { if (!processing) { setShowProModal(false); setAnimating(false); } }}>
          <div className="pro-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Subscribe to {selectedPlan.name}</h3>
            <p>{selectedPlan.desc}</p>
            <div className="pro-price">
              {billing === 'monthly' ? `$${selectedPlan.priceMonthly}/mo` : `$${selectedPlan.priceYearly}/yr`}
            </div>

            {animating ? (
              <div className="booking-animation">
                <div className="card" />
                <div className="loader">Processing payment & booking...</div>
              </div>
            ) : (
              <div className="pro-actions">
                <button className="btn btn-primary" disabled={processing} onClick={async () => {
                  // Start simulated payment + backend call
                  setProcessing(true);
                  setAnimating(true);
                  setMessage(null);

                  // show animation for ~2.2s then call backend
                  setTimeout(async () => {
                    try {
                      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
                      const token = localStorage.getItem('auth_token') || '';
                      const payload = {
                        userId: user?.id || user?._id || user?.userId || null,
                        email: user?.email || null,
                        name: user?.name || user?.fullName || null,
                        plan: 'pro',
                        billing: billing,
                        amount: billing === 'monthly' ? selectedPlan.priceMonthly : selectedPlan.priceYearly,
                        source: 'web' // optional meta
                      };

                      const res = await fetch(`${API_BASE}/api/pro/subscribe`, {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                        },
                        body: JSON.stringify(payload)
                      });

                      if (!res.ok) {
                        const txt = await res.text();
                        throw new Error(txt || `Subscription failed (${res.status})`);
                      }

                      const result = await res.json();
                      setMessage({ type: 'success', text: 'Subscription successful — your Pro features are active.' });
                      setAnimating(false);
                      // Immediately mark user as Pro in client state and persist per-user
                      try {
                        // Maintain a per-user pro map so status persists across reload/login
                        const PRO_MAP_KEY = 'auth_pro_map';
                        // Use internal id as canonical identifier when available
                        const identifier = user?.id || user?._id || user?.email || '';
                        if (identifier) {
                          const raw = localStorage.getItem(PRO_MAP_KEY);
                          const map = raw ? JSON.parse(raw) : {};
                          map[identifier] = true;
                          localStorage.setItem(PRO_MAP_KEY, JSON.stringify(map));
                          console.debug('[Pricing] set pro map for', identifier);
                        } else {
                          // fallback to legacy single flag
                          localStorage.setItem('auth_is_pro', 'true');
                          console.debug('[Pricing] set legacy auth_is_pro flag');
                        }

                        if (typeof setIsPro === 'function') setIsPro(true);
                      } catch (e) {
                        console.debug('Failed to set local pro flag', e);
                      }
                      // redirect to Pro features page after short delay so user sees success message
                      setTimeout(() => {
                        setShowProModal(false);
                        setSelectedPlan(null);
                        navigate('/pro');
                      }, 900);
                    } catch (err) {
                      setMessage({ type: 'error', text: err.message || 'Subscription failed' });
                      setAnimating(false);
                    } finally {
                      setProcessing(false);
                    }
                  }, 2200);
                }}>Pay & Activate</button>

                <button className="btn btn-outline" disabled={processing} onClick={() => { if (!processing) { setShowProModal(false); setSelectedPlan(null); } }}>Cancel</button>
              </div>
            )}

            {message && (
              <div className={`pro-message ${message.type === 'success' ? 'success' : 'error'}`}>{message.text}</div>
            )}
          </div>
        </div>
      )}

      <section className="faq-section">
        <h2>Frequently asked questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h5>Can I change plans later?</h5>
            <p>Yes — you can upgrade or downgrade your plan anytime from your account settings. Billing will be prorated based on your subscription.</p>
          </div>
          <div className="faq-item">
            <h5>Do you offer refunds?</h5>
            <p>We offer a 14-day money-back guarantee on annual plans. For monthly subscriptions or specific cases, contact support.</p>
          </div>
          <div className="faq-item">
            <h5>Is onboarding included for tutors?</h5>
            <p>Tutor plan includes onboarding resources and prioritized support to help you set up lessons and profiles.</p>
          </div>
        </div>
      </section>

      <footer className="pricing-cta-footer">
        <div className="footer-inner">
          <div>
            <h3>Ready to start learning or teaching?</h3>
            <p>Pick a plan and get going — you can always switch later.</p>
          </div>
          <div>
            <button
              className="btn btn-primary large"
              onClick={() => {
                if (!isAuthenticated) navigate('/auth', { state: { from: '/pricing' } });
                else navigate('/find-tutors');
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
