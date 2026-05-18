import { useState, useEffect } from 'react';
import { donationAPI } from '../../services/api';
import { Heart, Calendar, DollarSign, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';

const VisitorDonations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyDonations = async () => {
      try {
        const res = await donationAPI.getMine();
        setDonations(res.data.data.donations || []);
      } catch (error) {
        toast.error('Failed to load your donation history');
        // Fallback demo data
        setDonations([
          { id: 1, amount: 500, payment_method: 'razorpay', donation_type: 'general', payment_status: 'completed', created_at: new Date().toISOString() }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchMyDonations();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-['Playfair_Display']">My Donations</h1>
            <p className="text-[var(--text-light)]">Thank you for your generous support!</p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <div key={i} className="h-24 skeleton rounded-2xl" />)}
          </div>
        ) : donations.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-[var(--border-light)] shadow-sm">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold font-['Playfair_Display'] mb-2">No donations yet</h3>
            <p className="text-[var(--text-light)] mb-6">Your support can help save an animal's life today.</p>
            <a href="/donate" className="btn-primary inline-flex">Make a Donation</a>
          </div>
        ) : (
          <div className="space-y-4">
            {donations.map((d) => (
              <div key={d.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--border-light)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-[#059669] text-xl flex items-center gap-1">
                      <DollarSign className="w-5 h-5" /> ₹{parseFloat(d.amount).toLocaleString()}
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] rounded-md font-bold uppercase tracking-wider">
                      {d.payment_status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="flex items-center gap-1 capitalize"><CreditCard className="w-4 h-4"/> {d.payment_method}</span>
                    <span className="text-gray-300">•</span>
                    <span className="capitalize">{d.donation_type.replace('_', ' ')} Donation</span>
                  </p>
                </div>
                <div className="text-sm text-gray-500 flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> 
                  {new Date(d.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VisitorDonations;
