import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { donationAPI } from '../../services/api';
import { DollarSign, Search, Calendar, User, Mail, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDonations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDonations = async () => {
    try {
      const res = await donationAPI.getAll();
      setDonations(res.data.data.donations || []);
    } catch (error) {
      toast.error('Failed to fetch donations');
      // Fallback demo data
      setDonations([
        { id: 1, donor_name: 'John Doe', donor_email: 'john@example.com', amount: 500, payment_method: 'razorpay', created_at: new Date().toISOString() },
        { id: 2, donor_name: 'Jane Smith', donor_email: 'jane@example.com', amount: 1500, payment_method: 'razorpay', created_at: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();

    // Socket.IO Real-Time Updates
    const socket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000');
    
    socket.on('new_donation', () => {
      fetchDonations(); // Refresh the list when a new donation occurs
    });

    return () => socket.disconnect();
  }, []);

  const filteredDonations = donations.filter(d => 
    d.donor_name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.donor_email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">Donation Logs</h1>
            <p className="text-[var(--text-light)]">View and track all real-time platform donations</p>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search donor name or email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent outline-none w-full md:w-80"
            />
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => <div key={i} className="h-20 skeleton rounded-xl" />)}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-sm text-[var(--text-light)]">
                    <th className="p-4 font-medium">Donor Info</th>
                    <th className="p-4 font-medium">Amount</th>
                    <th className="p-4 font-medium">Method</th>
                    <th className="p-4 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredDonations.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-gray-500">No donations found.</td>
                    </tr>
                  ) : filteredDonations.map((d) => (
                    <tr key={d.id} className="hover:bg-gray-50 transition">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[var(--primary-50)] flex items-center justify-center">
                            <User className="w-5 h-5 text-[var(--primary)]" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{d.donor_name}</p>
                            <p className="text-xs text-gray-500 flex items-center gap-1">
                              <Mail className="w-3 h-3" /> {d.donor_email || 'N/A'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-[#059669] flex items-center gap-1">
                          <DollarSign className="w-4 h-4" /> ₹{parseFloat(d.amount).toLocaleString()}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium capitalize">
                          <CreditCard className="w-3 h-3" /> {d.payment_method}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" /> 
                          {new Date(d.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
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

export default AdminDonations;
