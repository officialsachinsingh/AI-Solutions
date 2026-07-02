import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users, Tag, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API = 'http://localhost:8000';

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [evtRes, allRes] = await Promise.all([
          axios.get(`${API}/api/events/${id}/`),
          axios.get(`${API}/api/events/`),
        ]);
        setEvent(evtRes.data);
        setRelated(allRes.data.filter(e => e.id !== Number(id)).slice(0, 3));
        setStatus('loaded');
      } catch {
        setStatus('error');
      }
    };
    fetchData();
  }, [id]);

  if (status === 'loading') return (
    <div className="pt-24 pb-20 max-w-5xl mx-auto px-6 animate-pulse space-y-6">
      <div className="h-4 bg-surface rounded w-32" />
      <div className="h-10 bg-surface rounded w-2/3" />
      <div className="h-64 bg-surface rounded-2xl" />
      <div className="space-y-3">
        <div className="h-4 bg-surface rounded w-full" />
        <div className="h-4 bg-surface rounded w-4/5" />
      </div>
    </div>
  );

  if (status === 'error') return (
    <div className="pt-32 text-center">
      <p className="text-text-secondary mb-4">Event not found.</p>
      <Link to="/events" className="outline-btn inline-flex">← Back to Events</Link>
    </div>
  );

  const imageUrl = event.image_url || (event.image && `${API}${event.image}`);
  const eventDate = new Date(event.event_date).toLocaleDateString('en-GB', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
  const eventTime = new Date(event.event_date).toLocaleTimeString('en-GB', {
    hour: '2-digit', minute: '2-digit',
  });
  const isPast = new Date(event.event_date) < new Date();
  const paragraphs = event.description.split('\n').filter(Boolean);

  const meta = [
    { icon: Calendar, label: 'Date & Time', value: `${eventDate} at ${eventTime}` },
    { icon: MapPin, label: 'Location', value: event.location },
    { icon: Users, label: 'Attendees', value: event.attendees || 'Open' },
    { icon: Tag, label: 'Category', value: event.category || 'Event' },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <Link to="/events" className="inline-flex items-center gap-2 text-text-muted text-xs hover:text-gold transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Events
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="section-label">Event</span>
              <span
                className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                style={{
                  background: isPast ? '#22222280' : '#D4A85315',
                  color: isPast ? '#665544' : '#D4A853',
                  border: `1px solid ${isPast ? '#333' : '#D4A85330'}`,
                }}
              >
                {isPast ? 'Past Event' : 'Upcoming'}
              </span>
            </div>
            <h1 className="section-title">{event.title}</h1>
          </div>
        </motion.div>

        <div className="divider mb-10" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-14">
          {/* Left: image + description */}
          <div className="lg:col-span-2 space-y-8">
            {imageUrl && (
              <motion.img
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                src={imageUrl}
                alt={event.title}
                className="w-full h-64 object-cover rounded-2xl"
                style={{ border: '1px solid #222' }}
              />
            )}

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <h2 className="text-base font-semibold text-text-primary mb-4">About This Event</h2>
              <div className="space-y-4">
                {paragraphs.length > 1 ? (
                  paragraphs.map((p, i) => (
                    <p key={i} className="text-text-secondary text-sm leading-relaxed">{p}</p>
                  ))
                ) : (
                  <p className="text-text-secondary text-sm leading-relaxed">{event.description}</p>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right: meta panel */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="gold-card p-6" style={{ border: '1px solid #D4A85325' }}>
              <h3 className="text-sm font-semibold text-text-primary mb-5">Event Details</h3>
              <div className="space-y-4">
                {meta.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: '#D4A85312' }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color: '#D4A853' }} />
                    </div>
                    <div>
                      <div className="text-[10px] text-text-muted uppercase tracking-wider">{label}</div>
                      <div className="text-xs text-text-secondary mt-0.5">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {!isPast && (
              <div className="gold-card p-5 text-center" style={{ border: '1px solid #D4A85320' }}>
                <p className="text-xs text-text-secondary mb-3">Interested in attending?</p>
                <Link to="/contact" className="gold-btn w-full justify-center text-xs">
                  Register Interest <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related events */}
        {related.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="divider mb-8" />
            <h2 className="text-lg font-semibold text-text-primary mb-6">More Events</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(e => {
                const d = new Date(e.event_date).toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' });
                return (
                  <Link key={e.id} to={`/events/${e.id}`} className="gold-card-hover p-5 block">
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full mb-3 inline-block"
                      style={{ background: '#D4A85315', color: '#D4A853' }}
                    >
                      {e.category || 'Event'}
                    </span>
                    <h3 className="text-xs font-semibold text-text-primary mb-2 line-clamp-2">{e.title}</h3>
                    <div className="flex items-center gap-1.5 text-text-muted text-[10px]">
                      <Calendar className="w-3 h-3" /> {d}
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EventDetail;
