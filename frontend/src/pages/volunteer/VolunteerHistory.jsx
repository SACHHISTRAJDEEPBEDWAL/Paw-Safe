import { useState, useEffect } from 'react';
import { rescueAPI } from '../../services/api';
import { Shield, Calendar, MapPin, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const VolunteerHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // Mocking fetching only completed ones for the volunteer
        const res = await rescueAPI.getAll({ status: 'completed' });
        setHistory(res.data.data.rescues || []);
      } catch (error) {
        setHistory([
          { id: 1, animal_type: 'Dog', description: 'Injured stray dog near the lake', location_address: 'Lavasa Lake, Dasve Village', status: 'completed', created_at: new Date(Date.now() - 86400000).toISOString(), completed_at: new Date().toISOString() }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-[var(--primary-50)] flex items-center justify-center text-[var(--primary)]">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Rescue History</h1>
            <p className="text-[var(--text-light)]">Your completed rescue missions</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <div key={i} className="h-28 skeleton rounded-2xl" />)}
          </div>
        ) : history.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-[var(--border-light)] shadow-sm">
            <Shield className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold font-['Playfair_Display'] mb-2">No completed missions yet</h3>
            <p className="text-[var(--text-light)] mb-6">Check your dashboard for new assignments.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--border-light)] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg font-['Playfair_Display'] capitalize">{r.animal_type} Rescue</h3>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Completed</span>
                  </div>
                  <p className="text-sm text-[var(--text)] mb-2">{r.description}</p>
                  <div className="text-sm text-gray-500 flex items-center gap-4">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {r.location_address}</span>
                  </div>
                </div>
                <div className="flex flex-col md:items-end gap-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> 
                    Completed: {new Date(r.completed_at || r.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VolunteerHistory;
