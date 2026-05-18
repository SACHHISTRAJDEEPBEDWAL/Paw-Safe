// ========================================
// LOGIN PAGE
// ========================================
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, PawPrint, Mail, Lock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('Please fill all fields');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      const routes = { admin: '/admin', employee: '/employee', volunteer: '/volunteer-dash', visitor: '/dashboard' };
      navigate(routes[user.role] || from);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-16 bg-[var(--bg)]">
        <div className="w-full max-w-md animate-fadeInUp">
          <Link to="/" className="flex items-center gap-2 text-[var(--primary)] font-bold text-xl mb-10">
            <PawPrint className="w-7 h-7" strokeWidth={2.5} />
            <span className="font-['Playfair_Display']">PawSafe</span>
          </Link>

          <h1 className="text-3xl lg:text-4xl font-bold font-['Playfair_Display'] mb-2">Welcome Back</h1>
          <p className="text-[var(--text-light)] mb-8">Sign in to continue your journey of helping animals.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[var(--text)] mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
                <input id="login-email" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition text-sm"
                  placeholder="you@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text)] mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
                <input id="login-password" type={showPassword ? 'text' : 'password'} value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                  className="w-full pl-12 pr-12 py-3.5 bg-white border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition text-sm"
                  placeholder="Enter your password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)]">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[var(--primary)] focus:ring-[var(--primary)]" />
                <span className="text-sm text-[var(--text-light)]">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-[var(--primary)] hover:underline font-medium">Forgot password?</Link>
            </div>

            <button id="login-submit" type="submit" disabled={loading}
              className="w-full py-3.5 bg-[var(--primary)] text-white font-semibold rounded-xl hover:bg-[var(--primary-light)] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm hover:shadow-md">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[var(--text-light)]">
            Don&apos;t have an account? <Link to="/register" className="text-[var(--primary)] font-semibold hover:underline">Create one</Link>
          </p>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-[var(--primary-50)] rounded-xl border border-[var(--primary-100)]">
            <p className="text-xs font-semibold text-[var(--primary)] mb-2">Demo Accounts (Password: Password123!)</p>
            <div className="grid grid-cols-2 gap-1 text-xs text-[var(--text-light)]">
              <span>Admin: admin@pawsafe.com</span>
              <span>Employee: priya@pawsafe.com</span>
              <span>Volunteer: rahul@pawsafe.com</span>
              <span>Visitor: ananya@pawsafe.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right - Visual */}
      <div className="hidden lg:flex w-1/2 gradient-hero items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1.5' fill='white'/%3E%3C/svg%3E")` }}></div>
        <div className="relative text-center px-16">
          <div className="text-8xl mb-8 animate-float">🐾</div>
          <h2 className="text-3xl font-bold text-white font-['Playfair_Display'] mb-4">Rescue. Adopt. Love.</h2>
          <p className="text-white/60 text-lg max-w-md mx-auto">Join thousands of volunteers and adopters making a difference in animal lives every day.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
