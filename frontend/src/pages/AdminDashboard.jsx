import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut, Trash2, LayoutDashboard, Inbox, TrendingUp,
  Users, Globe, Briefcase, Calendar, Mail, Phone, Building2,
  MapPin, ChevronRight, Eye, BarChart2, PieChart, Activity,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

const API = 'http://localhost:8000';

/* ── tiny SVG chart helpers ──────────────────────────────────────────── */

function BarChart({ data, color = '#D4A853', height = 120 }) {
  if (!data.length) return null;
  const max = Math.max(...data.map(d => d.value), 1);
  const w = 100 / data.length;
  return (
    <svg viewBox={`0 0 100 ${height}`} className="w-full" style={{ height }}>
      {data.map((d, i) => {
        const barH = (d.value / max) * (height - 24);
        const x = i * w + w * 0.15;
        const bw = w * 0.7;
        return (
          <g key={i}>
            <rect
              x={x} y={height - barH - 20} width={bw} height={barH}
              rx="3" fill={color} opacity="0.85"
            />
            <text x={x + bw / 2} y={height - 4} textAnchor="middle"
              fontSize="5" fill="#A89880">{d.label}</text>
            <text x={x + bw / 2} y={height - barH - 24} textAnchor="middle"
              fontSize="5.5" fill={color} fontWeight="bold">{d.value}</text>
          </g>
        );
      })}
    </svg>
  );
}

function DonutChart({ slices, size = 140 }) {
  if (!slices.length) return null;
  const total = slices.reduce((s, d) => s + d.value, 0) || 1;
  const r = 42; const cx = size / 2; const cy = size / 2;
  let cursor = -Math.PI / 2;
  const paths = slices.map((s, i) => {
    const angle = (s.value / total) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(cursor);
    const y1 = cy + r * Math.sin(cursor);
    cursor += angle;
    const x2 = cx + r * Math.cos(cursor);
    const y2 = cy + r * Math.sin(cursor);
    const large = angle > Math.PI ? 1 : 0;
    return (
      <path
        key={i}
        d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`}
        fill={s.color}
        opacity="0.88"
      />
    );
  });
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {paths}
      <circle cx={cx} cy={cy} r={r * 0.58} fill="#111111" />
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="11" fill="#D4A853" fontWeight="bold">
        {total}
      </text>
      <text x={cx} y={cy + 8} textAnchor="middle" fontSize="6.5" fill="#A89880">
        total
      </text>
    </svg>
  );
}

const GOLD_PALETTE = ['#D4A853', '#E8C87A', '#A8822E', '#c49040', '#8B6914', '#f0d080'];
const BLUE_PALETTE = ['#60a5fa', '#34d399', '#f59e0b', '#f472b6', '#a78bfa', '#38bdf8'];

/* ── KPI card ────────────────────────────────────────────────────────── */
function KpiCard({ label, value, sub, icon: Icon, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className="gold-card p-5 flex items-start gap-4"
    >
      <div className="p-2.5 rounded-xl shrink-0" style={{ background: '#D4A85318', border: '1px solid #D4A85328' }}>
        <Icon className="w-5 h-5" style={{ color: '#D4A853' }} />
      </div>
      <div className="min-w-0">
        <div className="text-2xl font-bold gold-text leading-none mb-1">{value}</div>
        <div className="text-text-primary text-sm font-medium">{label}</div>
        {sub && <div className="text-text-muted text-xs mt-0.5">{sub}</div>}
      </div>
    </motion.div>
  );
}

/* ── Login page ──────────────────────────────────────────────────────── */
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/token/`, { username, password });
      localStorage.setItem('admin_token', res.data.access);
      onLogin(res.data.access);
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #0A0800 0%, #100D04 50%, #080600 100%)' }}>
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'linear-gradient(#D4A853 1px, transparent 1px), linear-gradient(to right, #D4A853 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />
        {/* Glow */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, #D4A85314 0%, transparent 70%)',
        }} />
        <div className="relative z-10 text-center px-12">
          <Logo size={96} showText={false} />
          <div className="mt-8 divider w-20 mx-auto" />
          <h1 className="text-3xl font-bold text-text-primary mt-8 mb-3 tracking-tight">
            OSAID Admin Portal
          </h1>
          <p className="text-text-secondary text-sm leading-relaxed max-w-xs mx-auto">
            Manage your AI solutions platform. Monitor inquiries, analytics, and site content from one place.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 max-w-xs mx-auto">
            {[
              { label: 'Inquiries', icon: Inbox },
              { label: 'Analytics', icon: BarChart2 },
              { label: 'Portfolio', icon: Briefcase },
              { label: 'Content', icon: Activity },
            ].map(({ label, icon: Icon }) => (
              <div key={label} className="gold-card p-3 flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" style={{ color: '#D4A853' }} />
                <span className="text-text-secondary text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12"
        style={{ background: '#080808' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="w-full max-w-md"
        >
          {/* Logo + heading */}
          <div className="flex flex-col items-center mb-10">
            <div className="mb-5">
              <Logo size={52} showText />
            </div>
            <div className="divider w-16 mb-6" />
            <span className="section-label mb-2">Secure Access</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight">Sign In</h2>
            <p className="text-text-secondary text-sm mt-2">Enter your admin credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-widest">
                Username
              </label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#665544' }} />
                <input
                  required
                  type="text"
                  placeholder="admin"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="input-field pl-11"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-widest">
                Password
              </label>
              <div className="relative">
                <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#665544' }} />
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-field pl-11"
                />
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-red-400 text-sm py-2.5 px-4 rounded-lg"
                  style={{ background: '#ff000015', border: '1px solid #ff000030' }}
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="gold-btn w-full justify-center py-3.5 text-sm font-semibold mt-2"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Signing in…' : 'Sign In to Dashboard'}
              {!loading && <ChevronRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/" className="text-text-muted text-xs hover:text-gold transition-colors">
              ← Return to Website
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Dashboard ───────────────────────────────────────────────────────── */
function Dashboard({ token, onLogout }) {
  const [tab, setTab] = useState('overview');
  const [inquiries, setInquiries] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    setLoadingData(true);
    try {
      const res = await axios.get(`${API}/api/inquiries/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInquiries(res.data);
    } catch (err) {
      if (err.response?.status === 401) onLogout();
    } finally {
      setLoadingData(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await axios.delete(`${API}/api/inquiries/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInquiries(prev => prev.filter(i => i.id !== id));
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
    } catch {
      alert('Failed to delete.');
    }
  };

  /* ── derived analytics ── */
  const analytics = useMemo(() => {
    const now = new Date();

    // Last 7 days bar chart
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (6 - i));
      return { date: d, label: d.toLocaleDateString('en', { weekday: 'short' }), value: 0 };
    });
    inquiries.forEach(inq => {
      const created = new Date(inq.created_at);
      days.forEach(day => {
        if (created.toDateString() === day.date.toDateString()) day.value++;
      });
    });

    // Last 30 days bar chart (grouped by weeks)
    const weeks = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'].map(label => ({ label, value: 0 }));
    inquiries.forEach(inq => {
      const diff = Math.floor((now - new Date(inq.created_at)) / 86400000);
      if (diff < 7) weeks[3].value++;
      else if (diff < 14) weeks[2].value++;
      else if (diff < 21) weeks[1].value++;
      else if (diff < 28) weeks[0].value++;
    });

    // By country
    const countryMap = {};
    inquiries.forEach(inq => {
      const c = inq.country || 'Unknown';
      countryMap[c] = (countryMap[c] || 0) + 1;
    });
    const byCountry = Object.entries(countryMap)
      .sort((a, b) => b[1] - a[1]).slice(0, 6)
      .map(([name, value], i) => ({ name, value, color: GOLD_PALETTE[i] || '#888' }));

    // By job title
    const titleMap = {};
    inquiries.forEach(inq => {
      const t = inq.job_title || 'Other';
      titleMap[t] = (titleMap[t] || 0) + 1;
    });
    const byTitle = Object.entries(titleMap)
      .sort((a, b) => b[1] - a[1]).slice(0, 6)
      .map(([name, value], i) => ({ name, value, color: BLUE_PALETTE[i] || '#888' }));

    // By company
    const companyMap = {};
    inquiries.forEach(inq => {
      const c = inq.company_name || 'Individual';
      companyMap[c] = (companyMap[c] || 0) + 1;
    });
    const byCompany = Object.entries(companyMap)
      .sort((a, b) => b[1] - a[1]).slice(0, 5);

    const thisWeek = inquiries.filter(i => {
      const diff = (now - new Date(i.created_at)) / 86400000;
      return diff <= 7;
    }).length;
    const thisMonth = inquiries.filter(i => {
      const d = new Date(i.created_at);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    return { days, weeks, byCountry, byTitle, byCompany, thisWeek, thisMonth };
  }, [inquiries]);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  ];

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside
        className="hidden md:flex flex-col w-64 shrink-0 sticky top-0 h-screen border-r"
        style={{ background: '#0D0D0D', borderColor: '#1E1E1E' }}
      >
        {/* Logo */}
        <div className="px-6 py-6 border-b" style={{ borderColor: '#1E1E1E' }}>
          <Logo size={36} showText />
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-5 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
              style={{
                color: tab === id ? '#D4A853' : '#A89880',
                background: tab === id ? '#D4A85315' : 'transparent',
                border: tab === id ? '1px solid #D4A85330' : '1px solid transparent',
              }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-4 py-5 border-t space-y-2" style={{ borderColor: '#1E1E1E' }}>
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg" style={{ background: '#D4A85310' }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#D4A853', color: '#080808' }}>A</div>
            <div>
              <div className="text-xs font-semibold text-text-primary">Admin</div>
              <div className="text-[10px] text-text-muted">Super User</div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="md:hidden flex items-center justify-between px-5 py-4 border-b" style={{ background: '#0D0D0D', borderColor: '#1E1E1E' }}>
          <Logo size={28} showText />
          <div className="flex gap-2">
            {navItems.map(({ id, icon: Icon }) => (
              <button key={id} onClick={() => setTab(id)}
                className="p-2 rounded-lg transition-colors"
                style={{ color: tab === id ? '#D4A853' : '#665544', background: tab === id ? '#D4A85515' : 'transparent' }}>
                <Icon className="w-5 h-5" />
              </button>
            ))}
            <button onClick={onLogout} className="p-2 rounded-lg text-red-400">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {tab === 'overview' && (
            <motion.div key="overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto"
            >
              {/* Page heading */}
              <div>
                <h1 className="text-2xl font-bold text-text-primary">Analytics Overview</h1>
                <p className="text-text-muted text-sm mt-1">Real-time insights from your customer inquiries</p>
              </div>

              {/* KPI row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard label="Total Inquiries" value={inquiries.length} icon={Users} sub="All time" delay={0.05} />
                <KpiCard label="This Week" value={analytics.thisWeek} icon={TrendingUp} sub="Last 7 days" delay={0.1} />
                <KpiCard label="This Month" value={analytics.thisMonth} icon={Calendar} sub={new Date().toLocaleString('en', { month: 'long' })} delay={0.15} />
                <KpiCard label="Countries" value={analytics.byCountry.length} icon={Globe} sub="Unique origins" delay={0.2} />
              </div>

              {/* Bar charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Daily */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 }}
                  className="gold-card p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart2 className="w-4 h-4" style={{ color: '#D4A853' }} />
                    <div>
                      <div className="text-text-primary text-sm font-semibold">Daily Activity</div>
                      <div className="text-text-muted text-xs">Inquiries over the last 7 days</div>
                    </div>
                  </div>
                  {loadingData
                    ? <div className="h-32 bg-surface animate-pulse rounded-lg" />
                    : <BarChart data={analytics.days} color="#D4A853" height={130} />
                  }
                </motion.div>

                {/* Weekly */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.3 }}
                  className="gold-card p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="w-4 h-4" style={{ color: '#E8C87A' }} />
                    <div>
                      <div className="text-text-primary text-sm font-semibold">Monthly Trend</div>
                      <div className="text-text-muted text-xs">Weekly breakdown — last 4 weeks</div>
                    </div>
                  </div>
                  {loadingData
                    ? <div className="h-32 bg-surface animate-pulse rounded-lg" />
                    : <BarChart data={analytics.weeks} color="#E8C87A" height={130} />
                  }
                </motion.div>
              </div>

              {/* Pie charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* By country */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 }}
                  className="gold-card p-6"
                >
                  <div className="flex items-center gap-2 mb-5">
                    <Globe className="w-4 h-4" style={{ color: '#D4A853' }} />
                    <div>
                      <div className="text-text-primary text-sm font-semibold">By Country</div>
                      <div className="text-text-muted text-xs">Geographic distribution</div>
                    </div>
                  </div>
                  {loadingData
                    ? <div className="h-36 bg-surface animate-pulse rounded-lg" />
                    : (
                      <div className="flex items-center gap-6">
                        <DonutChart slices={analytics.byCountry} size={140} />
                        <div className="flex-1 space-y-2.5 min-w-0">
                          {analytics.byCountry.map(({ name, value, color }) => {
                            const pct = Math.round((value / (inquiries.length || 1)) * 100);
                            return (
                              <div key={name} className="flex items-center gap-2 text-xs">
                                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
                                <span className="text-text-secondary truncate flex-1">{name}</span>
                                <span className="text-text-muted shrink-0">{pct}%</span>
                                <span className="font-semibold shrink-0" style={{ color }}>{value}</span>
                              </div>
                            );
                          })}
                          {!analytics.byCountry.length && (
                            <p className="text-text-muted text-xs">No data yet</p>
                          )}
                        </div>
                      </div>
                    )
                  }
                </motion.div>

                {/* By job title */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.4 }}
                  className="gold-card p-6"
                >
                  <div className="flex items-center gap-2 mb-5">
                    <Briefcase className="w-4 h-4" style={{ color: '#60a5fa' }} />
                    <div>
                      <div className="text-text-primary text-sm font-semibold">By Job Title</div>
                      <div className="text-text-muted text-xs">Who's reaching out</div>
                    </div>
                  </div>
                  {loadingData
                    ? <div className="h-36 bg-surface animate-pulse rounded-lg" />
                    : (
                      <div className="flex items-center gap-6">
                        <DonutChart slices={analytics.byTitle} size={140} />
                        <div className="flex-1 space-y-2.5 min-w-0">
                          {analytics.byTitle.map(({ name, value, color }) => {
                            const pct = Math.round((value / (inquiries.length || 1)) * 100);
                            return (
                              <div key={name} className="flex items-center gap-2 text-xs">
                                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
                                <span className="text-text-secondary truncate flex-1">{name}</span>
                                <span className="text-text-muted shrink-0">{pct}%</span>
                                <span className="font-semibold shrink-0" style={{ color }}>{value}</span>
                              </div>
                            );
                          })}
                          {!analytics.byTitle.length && (
                            <p className="text-text-muted text-xs">No data yet</p>
                          )}
                        </div>
                      </div>
                    )
                  }
                </motion.div>
              </div>

              {/* Top companies */}
              {analytics.byCompany.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.45 }}
                  className="gold-card p-6"
                >
                  <div className="flex items-center gap-2 mb-5">
                    <Building2 className="w-4 h-4" style={{ color: '#D4A853' }} />
                    <div>
                      <div className="text-text-primary text-sm font-semibold">Top Companies</div>
                      <div className="text-text-muted text-xs">Most active organizations</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {analytics.byCompany.map(([name, count], i) => {
                      const pct = Math.round((count / (inquiries.length || 1)) * 100);
                      return (
                        <div key={name} className="flex items-center gap-3">
                          <div className="text-xs font-bold w-5 text-text-muted">{i + 1}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-text-primary text-xs truncate">{name}</span>
                              <span className="text-text-muted text-xs ml-2 shrink-0">{count} inquiry{count !== 1 ? 's' : ''}</span>
                            </div>
                            <div className="h-1.5 rounded-full" style={{ background: '#1A1A1A' }}>
                              <div className="h-1.5 rounded-full transition-all duration-700"
                                style={{ width: `${pct}%`, background: 'linear-gradient(to right, #D4A853, #E8C87A)' }} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Recent inquiries quick view */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5 }}
                className="gold-card p-6"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Inbox className="w-4 h-4" style={{ color: '#D4A853' }} />
                    <div className="text-text-primary text-sm font-semibold">Recent Inquiries</div>
                  </div>
                  <button onClick={() => setTab('inquiries')}
                    className="text-xs flex items-center gap-1 transition-colors"
                    style={{ color: '#D4A853' }}>
                    View All <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-3">
                  {inquiries.slice(0, 5).map(inq => (
                    <div key={inq.id}
                      className="flex items-center gap-3 p-3 rounded-lg transition-colors cursor-pointer"
                      style={{ background: '#111' }}
                      onClick={() => { setSelectedInquiry(inq); setTab('inquiries'); }}
                    >
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                        style={{ background: '#D4A85320', color: '#D4A853' }}>
                        {inq.full_name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-text-primary text-xs font-semibold truncate">{inq.full_name}</div>
                        <div className="text-text-muted text-xs truncate">{inq.company_name || inq.email}</div>
                      </div>
                      <div className="text-text-muted text-[10px] shrink-0">
                        {new Date(inq.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                  {!inquiries.length && (
                    <p className="text-text-muted text-xs text-center py-4">No inquiries yet</p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}

          {tab === 'inquiries' && (
            <motion.div key="inquiries"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex min-h-0"
            >
              {/* List panel */}
              <div className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-text-primary">Customer Inquiries</h1>
                    <p className="text-text-muted text-sm mt-1">{inquiries.length} total inquiry{inquiries.length !== 1 ? 's' : ''}</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm" style={{ background: '#D4A85315', border: '1px solid #D4A85330' }}>
                    <Inbox className="w-4 h-4" style={{ color: '#D4A853' }} />
                    <span className="gold-text font-bold">{inquiries.length}</span>
                  </div>
                </div>

                {loadingData ? (
                  <div className="space-y-4">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="gold-card h-28 animate-pulse" />
                    ))}
                  </div>
                ) : inquiries.length === 0 ? (
                  <div className="gold-card p-16 text-center">
                    <Inbox className="w-10 h-10 mx-auto mb-4" style={{ color: '#333' }} />
                    <p className="text-text-muted">No inquiries received yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq, idx) => (
                      <motion.div
                        key={inq.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.04 }}
                        onClick={() => setSelectedInquiry(selectedInquiry?.id === inq.id ? null : inq)}
                        className="gold-card p-5 cursor-pointer transition-all"
                        style={{
                          border: selectedInquiry?.id === inq.id ? '1px solid #D4A85360' : undefined,
                        }}
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                            style={{ background: '#D4A85320', color: '#D4A853' }}>
                            {inq.full_name?.[0]?.toUpperCase() || '?'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <h3 className="text-text-primary font-semibold text-sm truncate">{inq.full_name}</h3>
                                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                                  <span className="flex items-center gap-1 text-text-muted text-xs">
                                    <Mail className="w-3 h-3" />{inq.email}
                                  </span>
                                  {inq.phone_number && (
                                    <span className="flex items-center gap-1 text-text-muted text-xs">
                                      <Phone className="w-3 h-3" />{inq.phone_number}
                                    </span>
                                  )}
                                  {inq.country && (
                                    <span className="flex items-center gap-1 text-text-muted text-xs">
                                      <MapPin className="w-3 h-3" />{inq.country}
                                    </span>
                                  )}
                                  {inq.company_name && (
                                    <span className="flex items-center gap-1 text-text-muted text-xs">
                                      <Building2 className="w-3 h-3" />{inq.company_name}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-[10px] text-text-muted">{new Date(inq.created_at).toLocaleDateString()}</span>
                                <button
                                  onClick={e => { e.stopPropagation(); handleDelete(inq.id); }}
                                  className="p-1.5 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-400/10 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {inq.job_title && (
                              <div className="mt-2">
                                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                                  style={{ background: '#D4A85318', color: '#D4A853', border: '1px solid #D4A85328' }}>
                                  {inq.job_title}
                                </span>
                              </div>
                            )}

                            <AnimatePresence>
                              {selectedInquiry?.id === inq.id && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="mt-4 pt-4"
                                  style={{ borderTop: '1px solid #1E1E1E' }}
                                >
                                  <p className="text-text-muted text-xs font-semibold uppercase tracking-widest mb-2">Message</p>
                                  <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap">{inq.job_details}</p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── Root export ─────────────────────────────────────────────────────── */
const AdminDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem('admin_token'));

  const handleLogin = (t) => {
    localStorage.setItem('admin_token', t);
    setToken(t);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
  };

  if (!token) return <LoginPage onLogin={handleLogin} />;
  return <Dashboard token={token} onLogout={handleLogout} />;
};

export default AdminDashboard;
