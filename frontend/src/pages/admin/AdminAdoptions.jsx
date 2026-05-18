// ========================================
// ADMIN - ADOPTION REVIEW
// ========================================
import { useState, useEffect } from 'react';
import { adoptionAPI } from '../../services/api';
import { FileText, Check, X, Clock, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const statusColors = { pending: '#D97706', under_review: '#0EA5E9', approved: '#059669', rejected: '#DC2626' };

const AdminAdoptions = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try { const res = await adoptionAPI.getAll(); setApps(res.data.data.applications); }
      catch {
        setApps([
          { id: 1, applicant_name: 'Ananya Gupta', pet_name: 'Buddy', species: 'dog', status: 'pending', reason_for_adoption: 'I love dogs and have a big yard.', living_situation: 'house', created_at: '2026-05-10' },
          { id: 2, applicant_name: 'Ricky Bedwal', pet_name: 'Luna', species: 'cat', status: 'under_review', reason_for_adoption: 'Looking for a companion pet.', living_situation: 'apartment', created_at: '2026-05-12' },
        ]);
      } finally { setLoading(false); }
    };
    fetch();
  }, []);

  const handleReview = async (id, status) => {
    try { await adoptionAPI.review(id, { status }); } catch { /* demo */ }
    setApps(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast.success(`Application ${status}`);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold font-['Playfair_Display'] mb-2">Adoption Applications</h1>
        <p className="text-[var(--text-light)] mb-8">{apps.length} applications</p>

        <div className="space-y-4">
          {loading ? [...Array(3)].map((_, i) => <div key={i} className="h-28 skeleton rounded-2xl" />) :
            apps.map(app => (
              <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--border-light)]">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold capitalize" style={{ backgroundColor: `${statusColors[app.status]}15`, color: statusColors[app.status] }}>{app.status.replace('_', ' ')}</span>
                      <span className="text-xs text-[var(--text-muted)]">{new Date(app.created_at).toLocaleDateString()}</span>
                    </div>
                    <h3 className="font-bold text-lg">{app.applicant_name} → {app.pet_name}</h3>
                    <p className="text-sm text-[var(--text-light)] mt-1">"{app.reason_for_adoption}"</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">Living: {app.living_situation}</p>
                  </div>
                  {(app.status === 'pending' || app.status === 'under_review') && (
                    <div className="flex gap-2">
                      <button onClick={() => handleReview(app.id, 'approved')} className="px-4 py-2 bg-green-50 text-green-700 rounded-xl text-sm font-medium hover:bg-green-500 hover:text-white transition flex items-center gap-1">
                        <Check className="w-4 h-4" /> Approve
                      </button>
                      <button onClick={() => handleReview(app.id, 'rejected')} className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-500 hover:text-white transition flex items-center gap-1">
                        <X className="w-4 h-4" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default AdminAdoptions;
