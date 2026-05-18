// ========================================
// REGISTER PAGE
// ========================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, PawPrint, Mail, Lock, User, Phone, MapPin, ArrowRight, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'visitor', phone: '', address: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const passwordStrength = (pwd) => {
    let s = 0;
    if (pwd.length >= 8) s++; if (/[A-Z]/.test(pwd)) s++; if (/[0-9]/.test(pwd)) s++; if (/[^A-Za-z0-9]/.test(pwd)) s++;
    return s;
  };
  const strength = passwordStrength(form.password);
  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['', '#DC2626', '#D97706', '#2D5016', '#059669'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all required fields');
    if (form.phone && !/^\d{10}$/.test(form.phone.replace(/\D/g, ''))) return toast.error('Please enter a valid 10-digit phone number');
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    if (form.password.length < 8) return toast.error('Password must be at least 8 characters');
    if (!agreed) return toast.error('Please agree to the terms');
    setLoading(true);
    try {
      await register(form);
      toast.success('Registration successful! 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally { setLoading(false); }
  };

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div className="min-h-screen flex">
      {/* Left Visual */}
      <div className="hidden lg:flex w-1/2 gradient-hero items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1.5' fill='white'/%3E%3C/svg%3E")` }}></div>
        <div className="relative text-center px-16">
          <div className="text-8xl mb-8 animate-float">🐕</div>
          <h2 className="text-3xl font-bold text-white font-['Playfair_Display'] mb-4">Join Our Mission</h2>
          <p className="text-white/60 text-lg max-w-md mx-auto mb-10">Be part of a community that saves lives, one paw at a time.</p>
          <div className="space-y-4 text-left max-w-sm mx-auto">
            {['Browse and adopt rescued animals', 'Report and track rescue missions', 'Volunteer for field rescues', 'Donate to support animal welfare'].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/80 text-sm">
                <CheckCircle className="w-5 h-5 text-[var(--accent)] flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-[var(--bg)] overflow-y-auto">
        <div className="w-full max-w-lg animate-fadeInUp">
          <Link to="/" className="flex items-center gap-2 text-[var(--primary)] font-bold text-xl mb-8">
            <PawPrint className="w-7 h-7" strokeWidth={2.5} />
            <span className="font-['Playfair_Display']">PawSafe</span>
          </Link>

          <h1 className="text-3xl font-bold font-['Playfair_Display'] mb-2">Create Account</h1>
          <p className="text-[var(--text-light)] mb-6">Join PawSafe and start making a difference today.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input id="register-name" type="text" value={form.name} onChange={e => update('name', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 text-sm" placeholder="Your full name" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 text-sm" placeholder="+91-XXXXXXXXXX" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                <input id="register-email" type="email" value={form.email} onChange={e => update('email', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 text-sm" placeholder="you@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">I want to</label>
              <div className="grid grid-cols-2 gap-2">
                {[['visitor', '🏠 Adopt / Browse'], ['volunteer', '🤝 Volunteer']].map(([val, label]) => (
                  <button key={val} type="button" onClick={() => update('role', val)}
                    className={`py-3 px-4 rounded-xl text-sm font-medium border-2 transition-all ${form.role === val ? 'border-[var(--primary)] bg-[var(--primary-50)] text-[var(--primary)]' : 'border-[var(--border)] bg-white text-[var(--text-light)] hover:border-gray-300'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Password *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input id="register-password" type={showPassword ? 'text' : 'password'} value={form.password}
                    onChange={e => update('password', e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 text-sm" placeholder="Min 8 characters" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {form.password && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-300" style={{ width: `${strength * 25}%`, backgroundColor: strengthColors[strength] }} />
                    </div>
                    <span className="text-xs font-medium" style={{ color: strengthColors[strength] }}>{strengthLabels[strength]}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Confirm Password *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                  <input type={showPassword ? 'text' : 'password'} value={form.confirmPassword}
                    onChange={e => update('confirmPassword', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 bg-white border rounded-xl focus:outline-none focus:ring-2 text-sm ${form.confirmPassword && form.confirmPassword !== form.password ? 'border-red-300 focus:ring-red-200' : 'border-[var(--border)] focus:ring-[var(--primary)]/30'}`}
                    placeholder="Repeat password" />
                </div>
              </div>
            </div>

            <label className="flex items-start gap-2 cursor-pointer mt-2">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[var(--primary)]" />
              <span className="text-sm text-[var(--text-light)]">I agree to the <a href="#" className="text-[var(--primary)] font-medium">Terms of Service</a> and <a href="#" className="text-[var(--primary)] font-medium">Privacy Policy</a></span>
            </label>

            <button id="register-submit" type="submit" disabled={loading}
              className="w-full py-3.5 bg-[var(--primary)] text-white font-semibold rounded-xl hover:bg-[var(--primary-light)] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 mt-4">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Create Account <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--text-light)]">
            Already have an account? <Link to="/login" className="text-[var(--primary)] font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
