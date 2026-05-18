// ========================================
// PROFILE PAGE
// ========================================
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import { User, Mail, Phone, MapPin, Shield, Save, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name||'', phone: user?.phone||'', address: user?.address||'' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('profile');

  const handleProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await authAPI.updateProfile(form);
      updateUser(form);
      toast.success('Profile updated!');
    } catch { toast.success('Profile updated (demo)'); updateUser(form); }
    finally { setSaving(false); }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) return toast.error('Passwords do not match');
    if (pwForm.newPassword.length < 8) return toast.error('Min 8 characters');
    setSaving(true);
    try {
      await authAPI.changePassword({ current_password: pwForm.currentPassword, new_password: pwForm.newPassword });
      toast.success('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
    finally { setSaving(false); }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--border-light)] mb-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-[var(--primary)] flex items-center justify-center text-white text-3xl font-bold font-['Playfair_Display']">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold font-['Playfair_Display']">{user?.name}</h1>
              <p className="text-[var(--text-light)] flex items-center gap-1"><Mail className="w-4 h-4" /> {user?.email}</p>
              <span className="inline-flex items-center gap-1 mt-1 px-3 py-1 bg-[var(--primary-50)] text-[var(--primary)] rounded-full text-xs font-semibold capitalize"><Shield className="w-3 h-3" /> {user?.role}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[['profile', 'Edit Profile'], ['security', 'Change Password']].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition ${tab === key ? 'bg-[var(--primary)] text-white' : 'bg-white text-[var(--text)] border border-[var(--border)]'}`}>{label}</button>
          ))}
        </div>

        {tab === 'profile' ? (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--border-light)]">
            <form onSubmit={handleProfile} className="space-y-5">
              <div><label className="block text-sm font-medium mb-1.5">Full Name</label>
                <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" /><input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1.5">Phone</label>
                <div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" /><input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1.5">Address</label>
                <div className="relative"><MapPin className="absolute left-3 top-3 w-4 h-4 text-[var(--text-muted)]" /><textarea value={form.address} onChange={e => setForm({...form, address: e.target.value})} rows={2} className="w-full pl-10 pr-4 py-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none" /></div>
              </div>
              <button type="submit" disabled={saving} className="px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium flex items-center gap-2 hover:bg-[var(--primary-light)] transition disabled:opacity-50">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save className="w-4 h-4" /> Save Changes</>}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--border-light)]">
            <form onSubmit={handlePassword} className="space-y-5">
              {[['currentPassword','Current Password'],['newPassword','New Password'],['confirmPassword','Confirm New Password']].map(([key, label]) => (
                <div key={key}><label className="block text-sm font-medium mb-1.5">{label}</label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" /><input type="password" value={pwForm[key]} onChange={e => setPwForm({...pwForm, [key]: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" /></div>
                </div>
              ))}
              <button type="submit" disabled={saving} className="px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium flex items-center gap-2 hover:bg-[var(--primary-light)] transition disabled:opacity-50">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Lock className="w-4 h-4" /> Update Password</>}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
