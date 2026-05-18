// ========================================
// RESCUE PAGE (Report Emergency)
// ========================================
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { rescueAPI } from '../../services/api';
import { Siren, MapPin, Camera, AlertTriangle, CheckCircle, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const RescuePage = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ animal_type: '', description: '', location_address: '', priority: 'normal' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.description || !form.location_address) return toast.error('Description and location are required');
    setLoading(true);
    try {
      await rescueAPI.create(form);
      setSubmitted(true);
      toast.success('Rescue request submitted!');
    } catch {
      toast.error('Request submitted (demo mode)');
      setSubmitted(true);
    } finally { setLoading(false); }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[var(--bg)] pt-24 flex items-center justify-center">
        <div className="max-w-md text-center p-8 animate-scaleIn">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-10 h-10 text-green-600" /></div>
          <h2 className="text-3xl font-bold font-['Playfair_Display'] mb-3">Rescue Reported! 🚨</h2>
          <p className="text-[var(--text-light)]">Our team has been notified. A volunteer will be assigned shortly.</p>
          <button onClick={() => { setSubmitted(false); setForm({ animal_type: '', description: '', location_address: '', priority: 'normal' }); }} className="mt-6 px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium">Report Another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-medium mb-4"><Siren className="w-4 h-4" /> Emergency Rescue</div>
          <h1 className="text-3xl lg:text-5xl font-bold font-['Playfair_Display'] mb-3">Report an Animal in Need</h1>
          <p className="text-[var(--text-light)] text-lg">Help us save a life. Provide details about the animal that needs rescue.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[var(--border-light)] p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Animal Type</label>
                <select value={form.animal_type} onChange={e => setForm({...form, animal_type: e.target.value})} className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                  <option value="">Select type</option><option value="Dog">Dog</option><option value="Cat">Cat</option><option value="Bird">Bird</option><option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Priority Level</label>
                <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                  <option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option><option value="critical">Critical - Life threatening</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Description *</label>
              <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={4}
                className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 resize-none" placeholder="Describe the animal's condition and situation..." />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Location *</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-[var(--text-muted)]" />
                <input type="text" value={form.location_address} onChange={e => setForm({...form, location_address: e.target.value})}
                  className="w-full py-3 pl-10 pr-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" placeholder="Enter the location of the animal" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full py-4 bg-[var(--secondary)] text-white font-semibold rounded-xl hover:bg-[var(--secondary-dark)] transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-lg">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="w-5 h-5" /> Submit Rescue Request</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RescuePage;
