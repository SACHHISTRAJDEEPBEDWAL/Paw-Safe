import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { rescueAPI } from '../../services/api';
import { Shield, Search, Calendar, MapPin, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminRescues = () => {
  const [rescues, setRescues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchRescues = async () => {
    try {
      const res = await rescueAPI.getAll();
      setRescues(res.data.data.rescues || []);
    } catch (error) {
      toast.error('Failed to fetch rescues');
      // Fallback demo data
      setRescues([
        { id: 1, animal_type: 'Dog', location_address: '123 Main St', priority: 'critical', status: 'reported', created_at: new Date().toISOString() },
        { id: 2, animal_type: 'Cat', location_address: '456 Park Ave', priority: 'normal', status: 'assigned', created_at: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRescues();

    // Socket.IO Real-Time Updates
    const socket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000');
    
    socket.on('new_rescue', () => {
      fetchRescues(); // Refresh the list when a new rescue is reported
    });

    socket.on('rescue_updated', () => {
      fetchRescues(); // Refresh the list when a rescue is updated
    });

    return () => socket.disconnect();
  }, []);

  const filteredRescues = rescues.filter(r => 
    r.animal_type?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.location_address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.status?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'critical': return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-md font-bold uppercase flex items-center gap-1"><AlertCircle className="w-3 h-3"/> Critical</span>;
      case 'high': return <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-md font-bold uppercase">High</span>;
      case 'low': return <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-bold uppercase">Low</span>;
      default: return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md font-bold uppercase">Normal</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed': return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-md font-bold uppercase flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Completed</span>;
      case 'assigned': return <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-md font-bold uppercase flex items-center gap-1"><Clock className="w-3 h-3"/> Assigned</span>;
      case 'on_route': return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-md font-bold uppercase">On Route</span>;
      case 'rescued': return <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-md font-bold uppercase">Rescued</span>;
      default: return <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-bold uppercase">Reported</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Rescue Management</h1>
            <p className="text-[var(--text-light)]">Track and manage rescue requests in real-time</p>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search type, location, or status..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none w-full md:w-80"
            />
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => <div key={i} className="h-24 skeleton rounded-xl" />)}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-sm text-[var(--text-light)]">
                    <th className="p-4 font-medium">Animal Info</th>
                    <th className="p-4 font-medium">Location</th>
                    <th className="p-4 font-medium">Status & Priority</th>
                    <th className="p-4 font-medium">Reported Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredRescues.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-gray-500">No rescue reports found.</td>
                    </tr>
                  ) : filteredRescues.map((r) => (
                    <tr key={r.id} className="hover:bg-gray-50 transition">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[var(--primary-50)] flex items-center justify-center">
                            <Shield className="w-5 h-5 text-[var(--primary)]" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm capitalize">{r.animal_type}</p>
                            <p className="text-xs text-gray-500">ID: #{r.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 max-w-[200px] truncate">
                        <span className="text-sm flex items-center gap-1 text-gray-700">
                          <MapPin className="w-4 h-4 text-gray-400" /> 
                          {r.location_address}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col gap-2 items-start">
                          {getStatusBadge(r.status)}
                          {getPriorityBadge(r.priority)}
                        </div>
                      </td>
                      <td className="p-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" /> 
                          {new Date(r.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRescues;
