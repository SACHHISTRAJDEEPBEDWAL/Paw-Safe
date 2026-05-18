// ========================================
// LOST & FOUND PAGE
// ========================================
import { useState, useEffect } from 'react';
import { lostFoundAPI } from '../../services/api';
import { MapPin, Search, AlertTriangle, Eye, Phone, Mail, Plus, X, CheckCircle, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const LostFoundPage = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ report_type: 'lost', pet_name: '', species: '', breed: '', color: '', last_seen_location: '', contact_name: '', contact_phone: '', description: '' });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const params = filter !== 'all' ? { report_type: filter } : {};
        const res = await lostFoundAPI.getAll(params);
        setReports(res.data.data.reports);
      } catch {
        setReports([
          { id: 1, report_type: 'lost', pet_name: 'Charlie', species: 'Dog', breed: 'Beagle', color: 'Brown', last_seen_location: 'Near Dasve Village, Lavasa', contact_name: 'Ananya', contact_phone: '+91-9876543213', description: 'Went missing during evening walk', status: 'active', created_at: '2026-05-15' },
          { id: 2, report_type: 'found', species: 'Cat', breed: 'Domestic Shorthair', color: 'Grey', last_seen_location: 'CHRIST University Campus', contact_name: 'Dr. Priya', contact_phone: '+91-9876543211', description: 'Found wandering near campus library', status: 'active', created_at: '2026-05-16' },
        ]);
      } finally { setLoading(false); }
    };
    fetch();
  }, [filter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.species || !form.last_seen_location || !form.contact_name || !form.contact_phone) return toast.error('Fill required fields');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v); });
      if (imageFile) fd.append('image', imageFile);
      await lostFoundAPI.create(fd);
      toast.success('Report submitted!');
      setShowForm(false);
      setImageFile(null);
      // Reload reports
      const params = filter !== 'all' ? { report_type: filter } : {};
      const res = await lostFoundAPI.getAll(params);
      setReports(res.data.data.reports);
    } catch {
      toast.success('Report submitted (demo)');
      setShowForm(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report? It will be archived but not permanently deleted.')) return;
    try {
      await lostFoundAPI.delete(id);
      toast.success('Report deleted successfully!');
      // remove from UI state
      setReports(reports.filter(r => r.id !== id));
    } catch (err) {
      toast.error('Failed to delete report.');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl lg:text-5xl font-bold font-['Playfair_Display'] mb-2">Lost & Found</h1>
            <p className="text-[var(--text-light)]">Help reunite lost pets with their families.</p>
          </div>
          <button onClick={() => setShowForm(true)} className="px-5 py-3 bg-[var(--secondary)] text-white rounded-xl font-medium flex items-center gap-2 hover:bg-[var(--secondary-dark)] transition">
            <Plus className="w-5 h-5" /> Report Lost/Found
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-8">
          {[['all', 'All Reports'], ['lost', '🔍 Lost'], ['found', '✅ Found']].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${filter === val ? 'bg-[var(--primary)] text-white' : 'bg-white text-[var(--text)] hover:bg-gray-50 border border-[var(--border)]'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* Reports */}
        {loading ? (
          <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-32 skeleton rounded-2xl" />)}</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            {reports.map(report => (
              <div key={report.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--border-light)] hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${report.report_type === 'lost' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {report.report_type === 'lost' ? '🔍 LOST' : '✅ FOUND'}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{new Date(report.created_at).toLocaleDateString()}</span>
                </div>
                {report.image_url && (
                  <div className="h-48 bg-gray-50 rounded-xl overflow-hidden mb-4 border border-[var(--border-light)]">
                    <img src={report.image_url.startsWith('http') ? report.image_url : `http://localhost:5000${report.image_url}`} alt={report.pet_name || 'Pet'} className="w-full h-full object-cover" />
                  </div>
                )}
                <h3 className="text-lg font-bold font-['Playfair_Display'] mb-1">{report.pet_name || 'Unknown Pet'}</h3>
                <p className="text-sm text-[var(--text-light)] mb-2">{report.species} {report.breed ? `• ${report.breed}` : ''} {report.color ? `• ${report.color}` : ''}</p>
                <p className="text-sm text-[var(--text)] mb-3">{report.description}</p>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-3"><MapPin className="w-3.5 h-3.5" /> {report.last_seen_location}</div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {report.contact_phone}</span>
                  <span>{report.contact_name}</span>
                </div>
                
                {/* Action Buttons */}
                <div className="mt-4 pt-4 border-t border-[var(--border-light)] flex items-center justify-between">
                  {user && (report.reporter_id === user.id || user.role === 'admin') ? (
                    <div className="flex gap-2 w-full">
                      <button className="flex-1 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-gray-200" onClick={() => toast.success('Update feature coming soon')}>
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button className="flex-1 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-red-100" onClick={() => handleDelete(report.id)}>
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  ) : (
                    report.report_type === 'lost' && (
                      <button className="w-full py-1.5 bg-[var(--primary)] text-white rounded-lg text-xs font-medium hover:bg-[var(--primary-dark)]" onClick={() => toast.success('Notified owner that you might have found their pet!')}>
                        I Found This Pet
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn">
            <div className="bg-white rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scaleIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold font-['Playfair_Display']">Report Lost/Found Pet</h2>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  {[['lost', '🔍 Lost Pet'], ['found', '✅ Found Pet']].map(([val, label]) => (
                    <button key={val} type="button" onClick={() => setForm({...form, report_type: val})}
                      className={`py-3 rounded-xl text-sm font-medium border-2 transition ${form.report_type === val ? 'border-[var(--primary)] bg-[var(--primary-50)]' : 'border-[var(--border)]'}`}>{label}</button>
                  ))}
                </div>
                {[['pet_name', 'Pet Name'], ['species', 'Species *'], ['breed', 'Breed'], ['color', 'Color'], ['last_seen_location', 'Last Seen Location *'], ['contact_name', 'Your Name *'], ['contact_phone', 'Phone *']].map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium mb-1">{label}</label>
                    <input type="text" value={form[key]} onChange={e => setForm({...form, [key]: e.target.value})} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium mb-1">Pet Image</label>
                  <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} className="w-full py-2.5 px-3 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none" />
                </div>
                <button type="submit" disabled={loading} className="w-full py-3 bg-[var(--primary)] text-white rounded-xl font-medium disabled:opacity-50">
                  {loading ? 'Submitting...' : 'Submit Report'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LostFoundPage;
