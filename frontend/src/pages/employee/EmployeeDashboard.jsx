// ========================================
// EMPLOYEE DASHBOARD
// ========================================
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PawPrint, Shield, FileText, Users, ClipboardList, Plus, ArrowRight } from 'lucide-react';

const EmployeeDashboard = () => {
  const { user } = useAuth();

  const actions = [
    { to: '/admin/pets', icon: PawPrint, label: 'Manage Pets', desc: 'Add or edit pet profiles', color: 'var(--primary)' },
    { to: '/admin/rescues', icon: Shield, label: 'Rescue Cases', desc: 'Manage active rescues', color: 'var(--secondary)' },
    { to: '/admin/adoptions', icon: FileText, label: 'Review Adoptions', desc: 'Process applications', color: '#8B5CF6' },
    { to: '/admin/users', icon: Users, label: 'Volunteers', desc: 'View volunteer info', color: '#0EA5E9' },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-['Playfair_Display']">Employee Dashboard</h1>
          <p className="text-[var(--text-light)]">Welcome, {user?.name}. Manage your assigned tasks.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {actions.map((action, i) => (
            <Link key={i} to={action.to} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-[var(--border-light)]">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition" style={{ backgroundColor: `${action.color}12` }}>
                <action.icon className="w-6 h-6" style={{ color: action.color }} />
              </div>
              <h3 className="font-bold text-[var(--text)] mb-1">{action.label}</h3>
              <p className="text-sm text-[var(--text-light)]">{action.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
