// src/App.jsx
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import ProRoute from './components/ProRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Auth from './pages/Auth';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppWidget from './components/WhatsAppWidget';
import MyBookings from './pages/MyBookings';

// Component Imports
import HomeSection from './components/HomeSection';
import FindTutorsSection from './components/FindTutorsSection';
import BecomeTutor from './pages/BecomeTutor';
import About from './pages/About';
import Pricing from './pages/Pricing';
import ProFeatures from './pages/ProFeatures';
import Booking from './pages/Booking';
import Payment from './pages/Payment';

// Import tutor pages
import TutorDashboard from './pages/tutor/TutorDashboard';
import TutorClasses from './pages/tutor/TutorClasses';
import TutorSchedule from './pages/tutor/TutorSchedule';
import TutorStudents from './pages/tutor/TutorStudents';
import TutorEarnings from './pages/tutor/TutorEarnings';
import TutorProfile from './pages/tutor/TutorProfile';
import ProPlaylists from './pages/ProPlaylists';
import BookOrPlaylists from './components/BookOrPlaylists';

// Import admin pages
import AdminDashboard from './pages/admin/Dashboard';
import ActiveUsers from './pages/admin/ActiveUsers';
import ActiveTutors from './pages/admin/ActiveTutors';
import RequestedTutors from './pages/admin/RequestedTutors';
import AdminNav from './components/AdminNav';

// Import styles
import './styles/auth.css';
import './styles/tutor.css';
import './styles/admin.css';

// Separate component for the main app content to use hooks inside AuthProvider
function AppContent() {
  const { pathname } = useLocation();
  const { user, isAdmin } = useAuth();
  const isAuthPage = pathname === '/auth';

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation */}
      {!isAuthPage && (
        isAdmin && user?.email === 'singuluridurgaprasad92@gmail.com' 
          ? <AdminNav /> 
          : !pathname.startsWith('/admin') && <Navbar />
      )}

      {/* Main Content */}
      <main style={{ flexGrow: 1, paddingTop: isAuthPage ? 0 : '80px' }} className="route-container">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomeSection />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/pro" element={<ProRoute><ProFeatures /></ProRoute>} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><ActiveUsers /></AdminRoute>} />
          <Route path="/admin/tutors" element={<AdminRoute><ActiveTutors /></AdminRoute>} />
          <Route path="/admin/requests" element={<AdminRoute><RequestedTutors /></AdminRoute>} />

          {/* Protected Routes */}
          <Route path="/find-tutors" element={<ProtectedRoute><FindTutorsSection /></ProtectedRoute>} />
          <Route path="/become-a-tutor" element={<ProtectedRoute><BecomeTutor /></ProtectedRoute>} />
          <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
            <Route path="/playlists" element={<ProRoute><ProPlaylists /></ProRoute>} />
            <Route path="/book" element={<ProtectedRoute><BookOrPlaylists /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />

          {/* Tutor Routes */}
          <Route path="/tutor-dashboard" element={<ProtectedRoute><TutorDashboard /></ProtectedRoute>} />
          <Route path="/tutor-classes" element={<ProtectedRoute><TutorClasses /></ProtectedRoute>} />
          <Route path="/tutor-schedule" element={<ProtectedRoute><TutorSchedule /></ProtectedRoute>} />
          <Route path="/tutor-students" element={<ProtectedRoute><TutorStudents /></ProtectedRoute>} />
          <Route path="/tutor-earnings" element={<ProtectedRoute><TutorEarnings /></ProtectedRoute>} />
          <Route path="/tutor-profile" element={<ProtectedRoute><TutorProfile /></ProtectedRoute>} />

          {/* 404 Not Found Handler */}
          <Route 
            path="*" 
            element={<div style={{padding: '100px', textAlign: 'center'}}><h1>404</h1><p>Page Not Found</p></div>} 
          />
        </Routes>
      </main>

      {/* Footer */}
      {!isAuthPage && <Footer />}
      
      {/* WhatsApp Widget */}
      {!isAuthPage && <WhatsAppWidget />}
    </div>
  );
}

// Main App component
function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <AppContent />
    </AuthProvider>
  );
}

export default App;