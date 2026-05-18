// ========================================
// VISITOR DASHBOARD
// ========================================
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PawPrint, Heart, Search, MapPin, Siren, HandHeart, FileText, Bell, ArrowRight } from 'lucide-react';

const quickActions = [
  { to: '/pets', icon: Search, title: 'Browse Pets', desc: 'Find your perfect companion', color: 'var(--primary)' },
  { to: '/rescue', icon: Siren, title: 'Request Rescue', desc: 'Report an animal in need', color: 'var(--secondary)' },
  { to: '/lost-found', icon: MapPin, title: 'Lost & Found', desc: 'Report or find lost pets', color: '#0EA5E9' },
  { to: '/donate', icon: HandHeart, title: 'Donate', desc: 'Support our mission', color: 'var(--accent-dark)' },
  { to: '/dashboard/applications', icon: FileText, title: 'My Applications', desc: 'Track adoption status', color: '#8B5CF6' },
  { to: '/dashboard/donations', icon: Heart, title: 'My Donations', desc: 'View donation history', color: '#059669' },
];

const VisitorDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm border border-[var(--border-light)]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[var(--primary)] flex items-center justify-center text-white text-2xl font-bold font-['Playfair_Display']">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold font-['Playfair_Display']">Welcome, {user?.name?.split(' ')[0]}! 👋</h1>
              <p className="text-[var(--text-light)]">What would you like to do today?</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quickActions.map((action, i) => (
            <Link key={i} to={action.to}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-[var(--border-light)] flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition group-hover:scale-110"
                style={{ backgroundColor: `${action.color}12` }}>
                <action.icon className="w-6 h-6" style={{ color: action.color }} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-[var(--text)] mb-1 flex items-center gap-2">
                  {action.title}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="text-sm text-[var(--text-light)]">{action.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VisitorDashboard;
