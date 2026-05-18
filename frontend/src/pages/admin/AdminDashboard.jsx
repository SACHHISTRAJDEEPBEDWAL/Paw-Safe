// ========================================
// ADMIN DASHBOARD
// ========================================
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';
import { analyticsAPI } from '../../services/api';
import { Users, PawPrint, Shield, Heart, DollarSign, AlertTriangle, TrendingUp, FileText, Settings, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await analyticsAPI.getDashboard();
        setStats(res.data.data);
      } catch {
        // Fallback demo data
        setStats({
          users: { admin: 1, employee: 1, volunteer: 2, visitor: 1 },
          pets: { available: 6, adopted: 0, foster: 1, medical_care: 0 },
          rescues: { reported: 1, assigned: 1, completed: 1 },
          adoptions: { pending: 1, under_review: 1 },
          totalDonations: 7000,
          recentActivity: []
        });
      } finally { setLoading(false); }
    };
    fetchStats();

    // Socket.IO Real-Time Updates
    const socket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000');
    
    socket.on('new_donation', (data) => {
      setStats(prev => {
        if (!prev) return prev;
        toast.success(`New donation received: ₹${data.amount}!`);
        return { ...prev, totalDonations: prev.totalDonations + data.amount };
      });
    });

    socket.on('new_rescue', (data) => {
      setStats(prev => {
        if (!prev) return prev;
        if (data.priority === 'critical') toast.error(`CRITICAL RESCUE REPORTED: ${data.animal_type}`);
        else toast.success(`New Rescue Reported: ${data.animal_type}`);
        return { 
          ...prev, 
          rescues: { ...prev.rescues, reported: (prev.rescues.reported || 0) + 1 } 
        };
      });
    });

    socket.on('rescue_updated', (data) => {
      // Re-fetch full stats to ensure accurate counts on status changes
      fetchStats();
    });

    return () => socket.disconnect();
  }, []);

  const statCards = stats ? [
    { label: 'Total Users', value: Object.values(stats.users).reduce((a, b) => a + b, 0), icon: Users, color: 'var(--primary)', bg: 'var(--primary-50)' },
    { label: 'Available Pets', value: stats.pets.available || 0, icon: PawPrint, color: 'var(--accent-dark)', bg: '#FEF3E2' },
    { label: 'Active Rescues', value: (stats.rescues.reported || 0) + (stats.rescues.assigned || 0), icon: Shield, color: 'var(--secondary)', bg: '#FEE2E2' },
    { label: 'Pending Adoptions', value: (stats.adoptions.pending || 0) + (stats.adoptions.under_review || 0), icon: Heart, color: '#8B5CF6', bg: '#EDE9FE' },
    { label: 'Total Donations', value: `₹${(stats.totalDonations || 0).toLocaleString()}`, icon: DollarSign, color: '#059669', bg: '#D1FAE5' },
    { label: 'Volunteers', value: stats.users.volunteer || 0, icon: TrendingUp, color: '#0EA5E9', bg: '#E0F2FE' },
  ] : [];

  const adminLinks = [
    { to: '/admin/users', icon: Users, label: 'User Management', desc: 'Manage all users and roles' },
    { to: '/admin/pets', icon: PawPrint, label: 'Pet Management', desc: 'Add, edit, remove pets' },
    { to: '/admin/rescues', icon: Shield, label: 'Rescue Management', desc: 'View and assign rescues' },
    { to: '/admin/adoptions', icon: FileText, label: 'Adoption Review', desc: 'Review applications' },
    { to: '/admin/donations', icon: DollarSign, label: 'Donations', desc: 'View donation reports' },
    { to: '/admin/content', icon: FileText, label: 'Content Approvals', desc: 'Review user submissions' },
    { to: '/admin/activity', icon: Activity, label: 'Activity Log', desc: 'Audit trail' },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Admin Dashboard</h1>
            <p className="text-[var(--text-light)]">Welcome back, {user?.name}</p>
          </div>
          <div className="px-4 py-2 bg-[var(--primary-50)] text-[var(--primary)] rounded-full text-sm font-medium flex items-center gap-2">
            <Shield className="w-4 h-4" /> Administrator
          </div>
        </div>

        {/* Stats Grid */}
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-10">
            {[...Array(6)].map((_, i) => <div key={i} className="h-28 skeleton rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-10">
            {statCards.map((card, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-[var(--border-light)] hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: card.bg }}>
                  <card.icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
                <p className="text-2xl font-bold font-['Playfair_Display']">{card.value}</p>
                <p className="text-xs text-[var(--text-light)] mt-1">{card.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Quick Links */}
        <h2 className="text-xl font-bold font-['Playfair_Display'] mb-4">Management</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {adminLinks.map((link, i) => (
            <Link key={i} to={link.to} className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-[var(--border-light)] flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[var(--primary-50)] flex items-center justify-center group-hover:bg-[var(--primary)] transition">
                <link.icon className="w-5 h-5 text-[var(--primary)] group-hover:text-white transition" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--text)]">{link.label}</h3>
                <p className="text-xs text-[var(--text-light)]">{link.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
