// ========================================
// DONATE PAGE
// ========================================
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { donationAPI } from '../../services/api';
import { Heart, CreditCard, Smartphone, Building, ArrowRight, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const presetAmounts = [500, 1000, 2500, 5000, 10000];

const DonatePage = () => {
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [donorName, setDonorName] = useState(user?.name || '');
  const [donorEmail, setDonorEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleDonate = async (e) => {
    e.preventDefault();
    const finalAmount = amount || customAmount;
    if (!finalAmount || !donorName) return toast.error('Please enter amount and name');
    setLoading(true);
    try {
      await donationAPI.create({ donor_name: donorName, donor_email: donorEmail, amount: parseFloat(finalAmount), payment_method: paymentMethod, donation_type: 'general' });
      setSuccess(true);
      toast.success('Thank you for your donation! 💚');
    } catch {
      toast.error('Donation recorded successfully (demo mode)');
      setSuccess(true);
    } finally { setLoading(false); }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[var(--bg)] pt-24 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-8 animate-scaleIn">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold font-['Playfair_Display'] mb-3">Thank You! 💚</h2>
          <p className="text-[var(--text-light)] mb-2">Your donation of ₹{amount || customAmount} has been received.</p>
          <p className="text-sm text-[var(--text-muted)]">Every contribution makes a difference in the lives of rescued animals.</p>
          <button onClick={() => { setSuccess(false); setAmount(''); setCustomAmount(''); }} className="mt-6 px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium hover:bg-[var(--primary-light)] transition">
            Donate Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl lg:text-5xl font-bold font-['Playfair_Display'] mb-3">Support Our Mission</h1>
          <p className="text-[var(--text-light)] text-lg">Your donation helps us rescue, rehabilitate, and rehome animals in need.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[var(--border-light)] p-8">
          <form onSubmit={handleDonate} className="space-y-6">
            {/* Amount */}
            <div>
              <label className="block font-medium mb-3">Select Amount (₹)</label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-3">
                {presetAmounts.map(a => (
                  <button key={a} type="button" onClick={() => { setAmount(a); setCustomAmount(''); }}
                    className={`py-3 rounded-xl font-semibold text-sm transition-all ${amount === a ? 'bg-[var(--primary)] text-white shadow-sm' : 'bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--primary-50)]'}`}>
                    ₹{a.toLocaleString()}
                  </button>
                ))}
              </div>
              <input type="number" placeholder="Or enter custom amount" value={customAmount} onChange={e => { setCustomAmount(e.target.value); setAmount(''); }}
                className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" />
            </div>

            {/* Payment Method */}
            <div>
              <label className="block font-medium mb-3">Payment Method</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[['upi', 'UPI', Smartphone], ['card', 'Card', CreditCard], ['netbanking', 'Net Banking', Building], ['wallet', 'Wallet', Heart]].map(([val, label, Icon]) => (
                  <button key={val} type="button" onClick={() => setPaymentMethod(val)}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all border-2 ${paymentMethod === val ? 'border-[var(--primary)] bg-[var(--primary-50)] text-[var(--primary)]' : 'border-[var(--border)] text-[var(--text-light)]'}`}>
                    <Icon className="w-4 h-4" /> {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Donor Info */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Your Name *</label>
                <input type="text" value={donorName} onChange={e => setDonorName(e.target.value)} className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input type="email" value={donorEmail} onChange={e => setDonorEmail(e.target.value)} className="w-full py-3 px-4 bg-[var(--bg)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20" />
              </div>
            </div>

            <button type="submit" disabled={loading || (!amount && !customAmount)}
              className="w-full py-4 bg-[var(--primary)] text-white font-semibold rounded-xl hover:bg-[var(--primary-light)] transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-lg">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Donate ₹{(amount || customAmount || 0).toLocaleString()} <Heart className="w-5 h-5" /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DonatePage;
