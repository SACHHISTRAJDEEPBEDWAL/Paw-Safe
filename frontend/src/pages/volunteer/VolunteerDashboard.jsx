// ========================================
// VOLUNTEER DASHBOARD
// ========================================
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { rescueAPI } from '../../services/api';
import { MapPin, Shield, Clock, CheckCircle, AlertTriangle, Star, Truck, ArrowRight, Navigation } from 'lucide-react';
import toast from 'react-hot-toast';

const priorityColors = { critical: '#DC2626', high: '#D97706', normal: '#2D5016', low: '#6B7280' };

const VolunteerDashboard = () => {
  const { user } = useAuth();
  const [rescues, setRescues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await rescueAPI.getAll({ status: 'assigned' });
        setRescues(res.data.data.rescues || []);
      } catch {
        setRescues([
          { id: 1, animal_type: 'Dog', description: 'Injured stray dog near the lake', location_address: 'Lavasa Lake, Dasve Village', priority: 'critical', status: 'assigned', created_at: new Date().toISOString() },
          { id: 2, animal_type: 'Cat', description: 'Abandoned kittens near market', location_address: 'Lavasa Town Center', priority: 'high', status: 'reported', created_at: new Date().toISOString() },
        ]);
      } finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const quickStats = [
    { label: 'Total Rescues', value: '12', icon: Shield, color: 'var(--primary)' },
    { label: 'This Month', value: '3', icon: Clock, color: 'var(--accent-dark)' },
    { label: 'Rating', value: '4.8', icon: Star, color: '#D97706' },
    { label: 'Active', value: rescues.length.toString(), icon: AlertTriangle, color: 'var(--secondary)' },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Volunteer Dashboard</h1>
            <p className="text-[var(--text-light)]">Thank you for your service, {user?.name?.split(' ')[0]}! 🦸</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Available
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {quickStats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-[var(--border-light)]">
              <stat.icon className="w-6 h-6 mb-2" style={{ color: stat.color }} />
              <p className="text-2xl font-bold font-['Playfair_Display']">{stat.value}</p>
              <p className="text-xs text-[var(--text-light)]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Active Rescues */}
        <h2 className="text-xl font-bold font-['Playfair_Display'] mb-4">Active Rescue Missions</h2>
        {loading ? (
          <div className="space-y-4">{[1,2].map(i => <div key={i} className="h-28 skeleton rounded-2xl" />)}</div>
        ) : rescues.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-lg font-bold">No active missions</h3>
            <p className="text-[var(--text-light)] text-sm mt-1">All clear! Check back for new assignments.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {rescues.map(rescue => (
              <div key={rescue.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--border-light)] hover:shadow-md transition">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold text-white" style={{ backgroundColor: priorityColors[rescue.priority] }}>{rescue.priority.toUpperCase()}</span>
                      <span className="text-sm text-[var(--text-light)]">{rescue.animal_type}</span>
                    </div>
                    <p className="text-[var(--text)] font-medium mb-1">{rescue.description}</p>
                    <div className="flex items-center gap-1.5 text-sm text-[var(--text-light)]">
                      <MapPin className="w-4 h-4" /> {rescue.location_address}
                    </div>
                  </div>
                  <Link to={`/rescue/${rescue.id}`} className="px-5 py-2.5 bg-[var(--primary)] text-white rounded-xl text-sm font-medium hover:bg-[var(--primary-light)] transition flex items-center gap-2">
                    <Navigation className="w-4 h-4" /> View & Accept
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {[
            { to: '/volunteer-dash/map', icon: MapPin, label: 'Rescue Map', desc: 'View nearby rescues' },
            { to: '/volunteer-dash/history', icon: CheckCircle, label: 'Rescue History', desc: 'Past completed missions' },
            { to: '/volunteer-dash/leaderboard', icon: Star, label: 'Leaderboard', desc: 'Top volunteers' },
            { to: '/dashboard/donations', icon: Shield, label: 'My Donations', desc: 'View donation history' },
          ].map((link, i) => (
            <Link key={i} to={link.to} className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 border border-[var(--border-light)] flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--primary-50)] flex items-center justify-center">
                <link.icon className="w-5 h-5 text-[var(--primary)]" />
              </div>
              <div>
                <h3 className="font-semibold">{link.label}</h3>
                <p className="text-xs text-[var(--text-light)]">{link.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
