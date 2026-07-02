import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, Send, CheckCircle, User, Building2, MessageSquare } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:8000';

/* ── Star rating display ─────────────────────────────────────────── */
const Stars = ({ rating }) =>
  Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className="w-3.5 h-3.5"
      style={{ color: i < rating ? '#D4A853' : '#333', fill: i < rating ? '#D4A853' : 'transparent' }}
    />
  ));

/* ── Interactive star picker ─────────────────────────────────────── */
const StarPicker = ({ value, onChange }) => {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => {
        const v = i + 1;
        const active = v <= (hovered || value);
        return (
          <Star
            key={i}
            className="w-6 h-6 cursor-pointer transition-all"
            style={{
              color: active ? '#D4A853' : '#333',
              fill: active ? '#D4A853' : 'transparent',
              transform: active ? 'scale(1.15)' : 'scale(1)',
            }}
            onMouseEnter={() => setHovered(v)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(v)}
          />
        );
      })}
    </div>
  );
};

/* ── Testimonial card ────────────────────────────────────────────── */
const TestimonialCard = ({ testimonial, index }) => {
  const avatarUrl = testimonial.client_photo_url || (testimonial.client_photo && `${API_BASE}${testimonial.client_photo}`);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08 }}
      className="gold-card p-7 flex flex-col"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex gap-1">
          <Stars rating={testimonial.rating || 5} />
        </div>
        <Quote className="w-5 h-5" style={{ color: '#D4A85340' }} />
      </div>

      <p className="text-text-secondary text-sm leading-relaxed italic flex-1 mb-6">
        "{testimonial.review_text}"
      </p>

      <div className="flex items-center gap-3 pt-5" style={{ borderTop: '1px solid #1A1A1A' }}>
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={testimonial.client_name}
            className="w-10 h-10 rounded-full object-cover shrink-0"
            style={{ border: '1px solid #D4A85330' }}
          />
        ) : (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold"
            style={{ background: '#D4A85315', color: '#D4A853', border: '1px solid #D4A85330' }}
          >
            {testimonial.client_name?.charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <p className="text-sm font-semibold text-text-primary">{testimonial.client_name}</p>
          {testimonial.company && (
            <p className="text-xs text-text-muted">{testimonial.company}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ── Skeleton ────────────────────────────────────────────────────── */
const Skeleton = () => (
  <div className="gold-card p-7 animate-pulse space-y-4">
    <div className="h-3 bg-surface rounded w-1/3" />
    <div className="space-y-2">
      <div className="h-3 bg-surface rounded w-full" />
      <div className="h-3 bg-surface rounded w-4/5" />
      <div className="h-3 bg-surface rounded w-3/5" />
    </div>
    <div className="flex items-center gap-3 pt-4">
      <div className="w-10 h-10 rounded-full bg-surface" />
      <div className="space-y-1 flex-1">
        <div className="h-3 bg-surface rounded w-2/3" />
        <div className="h-2 bg-surface rounded w-1/2" />
      </div>
    </div>
  </div>
);

/* ── Review submission form ──────────────────────────────────────── */
const ReviewForm = ({ onSubmitted }) => {
  const [form, setForm] = useState({
    client_name: '',
    company: '',
    review_text: '',
    rating: 5,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.client_name.trim() || !form.review_text.trim()) {
      setError('Please fill in your name and review.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await axios.post(`${API_BASE}/api/testimonials/`, form);
      onSubmitted();
    } catch {
      setError('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="gold-card p-8 space-y-5"
    >
      {/* Name + Company row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-text-secondary uppercase tracking-widest mb-2">
            Your Name *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#665544' }} />
            <input
              type="text"
              required
              placeholder="Jane Smith"
              value={form.client_name}
              onChange={e => set('client_name', e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-text-secondary uppercase tracking-widest mb-2">
            Company <span className="text-text-muted normal-case tracking-normal">(optional)</span>
          </label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#665544' }} />
            <input
              type="text"
              placeholder="Acme Inc."
              value={form.company}
              onChange={e => set('company', e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>
      </div>

      {/* Star rating */}
      <div>
        <label className="block text-xs font-semibold text-text-secondary uppercase tracking-widest mb-3">
          Your Rating *
        </label>
        <StarPicker value={form.rating} onChange={v => set('rating', v)} />
      </div>

      {/* Review text */}
      <div>
        <label className="block text-xs font-semibold text-text-secondary uppercase tracking-widest mb-2">
          Your Review *
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3.5 w-4 h-4" style={{ color: '#665544' }} />
          <textarea
            required
            rows={4}
            placeholder="Share your experience working with AI Solutions…"
            value={form.review_text}
            onChange={e => set('review_text', e.target.value)}
            className="input-field pl-10 resize-none"
            style={{ paddingTop: '12px' }}
          />
        </div>
      </div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-red-400 text-sm px-4 py-2.5 rounded-lg"
            style={{ background: '#ff000012', border: '1px solid #ff000030' }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={submitting}
        className="gold-btn"
        style={{ opacity: submitting ? 0.7 : 1 }}
      >
        {submitting ? 'Submitting…' : 'Submit Review'}
        {!submitting && <Send className="w-4 h-4" />}
      </button>
    </motion.form>
  );
};

/* ── Success confirmation ─────────────────────────────────────────── */
const SuccessPanel = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="gold-card p-10 text-center"
    style={{ border: '1px solid #D4A85340' }}
  >
    <div
      className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
      style={{ background: '#D4A85318', border: '1px solid #D4A85340' }}
    >
      <CheckCircle className="w-7 h-7" style={{ color: '#D4A853' }} />
    </div>
    <h3 className="text-lg font-bold text-text-primary mb-2">Thank You!</h3>
    <p className="text-text-secondary text-sm max-w-sm mx-auto">
      Your review has been submitted. It will appear here once our team has approved it.
    </p>
  </motion.div>
);

/* ── Main page ───────────────────────────────────────────────────── */
const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [status, setStatus] = useState('loading');
  const [submitted, setSubmitted] = useState(false);

  const load = () => {
    setStatus('loading');
    axios.get(`${API_BASE}/api/testimonials/`)
      .then(r => { setTestimonials(r.data || []); setStatus('loaded'); })
      .catch(() => setStatus('error'));
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="section-label block mb-4">Testimonials</span>
          <h1 className="section-title mb-6">
            What Our <span className="gold-text">Clients Say</span>
          </h1>
          <p className="section-subtitle">
            Real feedback from businesses we've helped transform with intelligent technology.
          </p>
        </motion.div>

        <div className="divider mb-12" />

        {/* Testimonials grid */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        )}

        {status === 'error' && (
          <div className="gold-card p-8 text-center text-text-secondary text-sm mb-20">
            Unable to load testimonials. Please try again later.
          </div>
        )}

        {status === 'loaded' && testimonials.length === 0 && (
          <div className="gold-card p-12 text-center text-text-secondary text-sm mb-20">
            No testimonials yet — be the first to leave a review below!
          </div>
        )}

        {status === 'loaded' && testimonials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        )}

        {/* Leave a review section */}
        <div className="divider mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="section-label block mb-3">Share Your Experience</span>
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
            Leave a <span className="gold-text">Review</span>
          </h2>
          <p className="text-text-secondary text-sm max-w-lg">
            Worked with AI Solutions? We'd love to hear about your experience. Your feedback helps others make informed decisions.
          </p>
        </motion.div>

        <div className="max-w-2xl">
          {submitted ? (
            <SuccessPanel />
          ) : (
            <ReviewForm onSubmitted={() => setSubmitted(true)} />
          )}
        </div>

      </div>
    </div>
  );
};

export default Testimonials;
