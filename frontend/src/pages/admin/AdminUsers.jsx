// ========================================
// ADMIN - USER MANAGEMENT
// ========================================
import { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';
import { Users, Search, Edit, Trash2, Shield, ChevronDown, X, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const roleColors = { admin: '#DC2626', employee: '#2D5016', volunteer: '#D97706', visitor: '#6B7280' };

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await userAPI.getAll();
        setUsers(res.data.data.users);
      } catch {
        setUsers([
          { id: 1, name: 'Admin User', email: 'admin@pawsafe.com', role: 'admin', phone: '+91-9876543210', is_verified: true, created_at: '2026-01-15' },
          { id: 2, name: 'Dr. Priya Patel', email: 'priya@pawsafe.com', role: 'employee', phone: '+91-9876543211', is_verified: true, created_at: '2026-02-01' },
          { id: 3, name: 'Rahul Sharma', email: 'rahul@pawsafe.com', role: 'volunteer', phone: '+91-9876543212', is_verified: true, created_at: '2026-02-15' },
          { id: 4, name: 'Sneha Verma', email: 'sneha@pawsafe.com', role: 'volunteer', phone: '+91-9876543214', is_verified: true, created_at: '2026-03-01' },
          { id: 5, name: 'Ananya Gupta', email: 'ananya@pawsafe.com', role: 'visitor', phone: '+91-9876543213', is_verified: true, created_at: '2026-03-10' },
        ]);
      } finally { setLoading(false); }
    };
    fetch();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await userAPI.update(userId, { role: newRole });
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      toast.success('Role updated');
    } catch {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      toast.success('Role updated (demo)');
    }
    setEditUser(null);
  };

  const handleDelete = async (userId) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await userAPI.delete(userId);
      setUsers(prev => prev.filter(u => u.id !== userId));
      toast.success('User deleted');
    } catch {
      setUsers(prev => prev.filter(u => u.id !== userId));
      toast.success('User removed (demo)');
    }
  };

  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">User Management</h1>
            <p className="text-[var(--text-light)]">{users.length} registered users</p>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-[var(--border-light)] mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
              className="w-full pl-12 pr-4 py-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-[var(--border-light)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--bg)] border-b border-[var(--border)]">
                  <th className="text-left py-4 px-6 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wider">User</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wider">Role</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wider">Phone</th>
                  <th className="text-left py-4 px-6 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wider">Joined</th>
                  <th className="text-right py-4 px-6 text-xs font-semibold text-[var(--text-light)] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i}><td colSpan={5} className="py-4 px-6"><div className="h-8 skeleton rounded" /></td></tr>
                  ))
                ) : filtered.map(user => (
                  <tr key={user.id} className="border-b border-[var(--border-light)] hover:bg-[var(--bg)]/50 transition">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-bold text-sm">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-[var(--text-muted)]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {editUser === user.id ? (
                        <select value={user.role} onChange={e => handleRoleChange(user.id, e.target.value)}
                          className="py-1.5 px-2 bg-[var(--bg)] rounded-lg text-xs focus:outline-none" autoFocus onBlur={() => setEditUser(null)}>
                          <option value="visitor">Visitor</option><option value="volunteer">Volunteer</option>
                          <option value="employee">Employee</option><option value="admin">Admin</option>
                        </select>
                      ) : (
                        <button onClick={() => setEditUser(user.id)} className="px-3 py-1 rounded-full text-xs font-bold capitalize" style={{ backgroundColor: `${roleColors[user.role]}15`, color: roleColors[user.role] }}>
                          {user.role}
                        </button>
                      )}
                    </td>
                    <td className="py-4 px-6 text-sm text-[var(--text-light)]">{user.phone || '—'}</td>
                    <td className="py-4 px-6 text-sm text-[var(--text-light)]">{new Date(user.created_at).toLocaleDateString()}</td>
                    <td className="py-4 px-6 text-right">
                      <button onClick={() => handleDelete(user.id)} className="p-2 text-[var(--text-muted)] hover:text-red-500 hover:bg-red-50 rounded-lg transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
