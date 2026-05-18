import { useState, useEffect } from 'react';
import { adoptionAPI } from '../../services/api';
import { FileText, Calendar, PawPrint, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const VisitorApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await adoptionAPI.getMine();
        setApplications(res.data.data.adoptions || []);
      } catch (error) {
        toast.error('Failed to load applications');
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved': return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Approved</span>;
      case 'rejected': return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase flex items-center gap-1"><XCircle className="w-3 h-3"/> Rejected</span>;
      case 'under_review': return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase flex items-center gap-1"><Clock className="w-3 h-3"/> Under Review</span>;
      default: return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold uppercase flex items-center gap-1"><Clock className="w-3 h-3"/> Pending</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-[var(--primary-50)] flex items-center justify-center text-[var(--primary)]">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">My Applications</h1>
            <p className="text-[var(--text-light)]">Track your pet adoption requests</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <div key={i} className="h-28 skeleton rounded-2xl" />)}
          </div>
        ) : applications.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-[var(--border-light)] shadow-sm">
            <PawPrint className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold font-['Playfair_Display'] mb-2">No applications yet</h3>
            <p className="text-[var(--text-light)] mb-6">Find your perfect companion and start the adoption process.</p>
            <Link to="/pets" className="btn-primary inline-flex">Browse Pets</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--border-light)] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg font-['Playfair_Display']">Pet #{app.pet_id}</h3>
                    {getStatusBadge(app.status)}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-1">{app.living_situation} • {app.experience_level} Experience</p>
                </div>
                <div className="flex flex-col md:items-end gap-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> 
                    {new Date(app.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                  <Link to={`/pets/${app.pet_id}`} className="text-[var(--primary)] font-medium hover:underline flex items-center gap-1">
                    View Pet <PawPrint className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VisitorApplications;
