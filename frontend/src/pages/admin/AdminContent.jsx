import { useState, useEffect } from 'react';
import { contentAPI } from '../../services/api';
import { Check, X, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminContent = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const res = await contentAPI.getPending();
      setSubmissions(res.data.data.submissions);
    } catch (err) {
      toast.error('Failed to load submissions');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await contentAPI.updateStatus(id, status);
      toast.success(`Content ${status} successfully!`);
      fetchSubmissions();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold font-['Playfair_Display'] mb-8">Content Approvals</h1>
        
        {loading ? (
          <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-32 skeleton rounded-2xl" />)}</div>
        ) : submissions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-[var(--border-light)]">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-[var(--text-light)]">No pending content submissions to review.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map(sub => (
              <div key={sub.id} className="bg-white p-6 rounded-2xl border border-[var(--border-light)] shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-['Playfair_Display'] mb-1">{sub.title}</h3>
                    <p className="text-sm text-[var(--text-light)]">
                      Topic: <span className="font-semibold text-[var(--primary)]">{sub.topic}</span> • 
                      Submitted by: {sub.author_name} ({sub.author_email})
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleStatusUpdate(sub.id, 'approved')} className="px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100 flex items-center gap-1">
                      <Check className="w-4 h-4" /> Approve
                    </button>
                    <button onClick={() => handleStatusUpdate(sub.id, 'rejected')} className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 flex items-center gap-1">
                      <X className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl text-sm whitespace-pre-wrap border border-gray-100 max-h-64 overflow-y-auto">
                  {sub.body}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminContent;
