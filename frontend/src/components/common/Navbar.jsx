// ========================================
// NAVBAR COMPONENT
// ========================================
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, Heart, Bell, LogOut, User, ChevronDown, PawPrint, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); setDropdownOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  const isHome = location.pathname === '/';
  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-lg shadow-md border-b border-[var(--border)]'
    : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-[var(--text)]' : 'text-white';
  const logoColor = scrolled || !isHome ? 'text-[var(--primary)]' : 'text-white';

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/pets', label: 'Adopt a Pet' },
    { to: '/rescue', label: 'Rescue' },
    { to: '/lost-found', label: 'Lost & Found' },
    { to: '/donate', label: 'Donate' },
  ];

  const getDashboardLink = () => {
    if (!user) return '/dashboard';
    const routes = { admin: '/admin', employee: '/employee', volunteer: '/volunteer-dash', visitor: '/dashboard' };
    return routes[user.role] || '/dashboard';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className={`flex items-center gap-2 font-bold text-xl lg:text-2xl ${logoColor} hover:opacity-80 transition`}>
            <PawPrint className="w-7 h-7 lg:w-8 lg:h-8" strokeWidth={2.5} />
            <span className="font-['Playfair_Display'] tracking-wide">PawSafe</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? 'bg-[var(--primary)]/10 text-[var(--primary)]'
                    : `${textColor} hover:bg-[var(--primary)]/5 hover:text-[var(--primary)]`
                }`}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="flex items-center gap-2 px-4 py-2 bg-[var(--primary)] text-white rounded-lg hover:bg-[var(--primary-light)] transition font-medium text-sm">
                  <Shield className="w-4 h-4" />
                  Dashboard
                </Link>
                <div className="relative">
                  <button onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${textColor} hover:bg-[var(--primary)]/5`}>
                    <div className="w-8 h-8 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-semibold text-sm">
                      {user?.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-[var(--border)] py-2 animate-scaleIn origin-top-right">
                      <div className="px-4 py-3 border-b border-[var(--border)]">
                        <p className="font-semibold text-sm">{user?.name}</p>
                        <p className="text-xs text-[var(--text-muted)] capitalize">{user?.role}</p>
                      </div>
                      <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-[var(--primary-50)] transition">
                        <User className="w-4 h-4" /> Profile
                      </Link>
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-[var(--danger)] hover:bg-red-50 transition">
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className={`px-4 py-2 rounded-lg text-sm font-medium transition ${textColor} hover:bg-[var(--primary)]/5`}>
                  Log In
                </Link>
                <Link to="/register" className="px-5 py-2.5 bg-[var(--secondary)] text-white rounded-lg hover:bg-[var(--secondary-dark)] transition font-medium text-sm shadow-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className={`lg:hidden p-2 rounded-lg ${textColor}`}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-[var(--border)] shadow-lg animate-fadeIn">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition ${
                  location.pathname === link.to ? 'bg-[var(--primary-50)] text-[var(--primary)]' : 'text-[var(--text)] hover:bg-gray-50'
                }`}>
                {link.label}
              </Link>
            ))}
            <hr className="my-2 border-[var(--border)]" />
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="block px-4 py-3 rounded-lg text-sm font-medium text-[var(--primary)] bg-[var(--primary-50)]">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-[var(--danger)]">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-3 rounded-lg text-sm font-medium">Log In</Link>
                <Link to="/register" className="block px-4 py-3 rounded-lg text-sm font-medium bg-[var(--secondary)] text-white text-center">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
