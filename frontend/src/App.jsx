// ========================================
// MAIN APP - Router & Layout
// ========================================
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Public Pages
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

import ResourcePage from './pages/public/ResourcePage';

// Visitor Pages
import BrowsePets from './pages/visitor/BrowsePets';
import PetDetail from './pages/visitor/PetDetail';
import VisitorDashboard from './pages/visitor/VisitorDashboard';
import VisitorDonations from './pages/visitor/VisitorDonations';
import VisitorApplications from './pages/visitor/VisitorApplications';
import DonatePage from './pages/visitor/DonatePage';
import RescuePage from './pages/visitor/RescuePage';
import LostFoundPage from './pages/visitor/LostFoundPage';
import ProfilePage from './pages/visitor/ProfilePage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminPets from './pages/admin/AdminPets';
import AdminAdoptions from './pages/admin/AdminAdoptions';
import AdminDonations from './pages/admin/AdminDonations';
import AdminRescues from './pages/admin/AdminRescues';
import AdminContent from './pages/admin/AdminContent';

// Role Dashboards
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import VolunteerMap from './pages/volunteer/VolunteerMap';
import VolunteerHistory from './pages/volunteer/VolunteerHistory';
import VolunteerLeaderboard from './pages/volunteer/VolunteerLeaderboard';

const Layout = ({ children }) => {
  const location = useLocation();
  const noNavFooter = ['/login', '/register', '/forgot-password', '/reset-password'].includes(location.pathname);
  return (
    <>
      {!noNavFooter && <Navbar />}
      <main className="min-h-screen">{children}</main>
      {!noNavFooter && <Footer />}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{
          duration: 4000,
          style: { fontFamily: 'DM Sans', borderRadius: '12px', padding: '14px 20px', fontSize: '14px' }
        }} />
        <Layout>
          <Routes>
            {/* Public */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/pets" element={<BrowsePets />} />
            <Route path="/pets/:id" element={<PetDetail />} />
            <Route path="/rescue" element={<RescuePage />} />
            <Route path="/lost-found" element={<LostFoundPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/resources/:topic" element={<ResourcePage />} />

            {/* Protected - All Users */}
            <Route path="/profile" element={
              <ProtectedRoute><ProfilePage /></ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute><VisitorDashboard /></ProtectedRoute>
            } />
            <Route path="/dashboard/donations" element={
              <ProtectedRoute><VisitorDonations /></ProtectedRoute>
            } />
            <Route path="/dashboard/applications" element={
              <ProtectedRoute><VisitorApplications /></ProtectedRoute>
            } />

            {/* Admin */}
            <Route path="/admin" element={
              <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>
            } />
            <Route path="/admin/pets" element={
              <ProtectedRoute roles={['admin', 'employee']}><AdminPets /></ProtectedRoute>
            } />
            <Route path="/admin/adoptions" element={
              <ProtectedRoute roles={['admin', 'employee']}><AdminAdoptions /></ProtectedRoute>
            } />
            <Route path="/admin/donations" element={
              <ProtectedRoute roles={['admin']}><AdminDonations /></ProtectedRoute>
            } />
            <Route path="/admin/rescues" element={
              <ProtectedRoute roles={['admin']}><AdminRescues /></ProtectedRoute>
            } />
            <Route path="/admin/content" element={
              <ProtectedRoute roles={['admin']}><AdminContent /></ProtectedRoute>
            } />

            {/* Employee */}
            <Route path="/employee" element={
              <ProtectedRoute roles={['admin', 'employee']}><EmployeeDashboard /></ProtectedRoute>
            } />

            {/* Volunteer */}
            <Route path="/volunteer-dash" element={
              <ProtectedRoute roles={['admin', 'volunteer']}><VolunteerDashboard /></ProtectedRoute>
            } />
            <Route path="/volunteer-dash/map" element={
              <ProtectedRoute roles={['admin', 'volunteer']}><VolunteerMap /></ProtectedRoute>
            } />
            <Route path="/volunteer-dash/history" element={
              <ProtectedRoute roles={['admin', 'volunteer']}><VolunteerHistory /></ProtectedRoute>
            } />
            <Route path="/volunteer-dash/leaderboard" element={
              <ProtectedRoute roles={['admin', 'volunteer']}><VolunteerLeaderboard /></ProtectedRoute>
            } />

            {/* 404 */}
            <Route path="*" element={
              <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
                <div className="text-center">
                  <div className="text-8xl mb-4">🐾</div>
                  <h1 className="text-4xl font-bold font-['Playfair_Display'] mb-2">Page Not Found</h1>
                  <p className="text-[var(--text-light)] mb-6">The page you&apos;re looking for doesn&apos;t exist.</p>
                  <a href="/" className="px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium">Go Home</a>
                </div>
              </div>
            } />
          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
