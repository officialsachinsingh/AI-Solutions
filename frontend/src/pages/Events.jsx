import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Calendar, MapPin, Users, Tag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:8000';

const defaultUpcoming = [
  { id: 1, title: 'AI Summit 2027', date: 'May 15, 2027', category: 'Conference', description: 'Join industry leaders to discuss the future of artificial intelligence, machine learning applications, and enterprise automation strategies.', location: 'Lalitpur, Sanepa', attendees: '150+' },
  { id: 2, title: 'Web Development Workshop', date: 'May 22, 2027', category: 'Workshop', description: 'Hands-on workshop covering modern web frameworks, responsive design, and best practices for building scalable applications.', location: 'Baneshwor, Kathmandu', attendees: '150' },
  { id: 3, title: 'AI in Healthcare Webinar', date: 'June 5, 2027', category: 'Webinar', description: 'Explore how artificial intelligence is transforming healthcare delivery, diagnostics, and patient care management.', location: 'Virtual', attendees: '200' },
];

const defaultPast = [
  { id: 4, title: 'Digital Transformation Expo', date: 'April 10, 2026', category: 'Expo', description: 'A comprehensive showcase of cutting-edge technologies and solutions for business modernization and digital innovation.', location: 'Bhaktapur', attendees: '75+' },
  { id: 5, title: 'Machine Learning Bootcamp', date: 'March 28, 2026', category: 'Training', description: 'Intensive 3-week bootcamp covering ML fundamentals, neural networks, and practical implementation.', location: 'Virtual', attendees: '200' },
  { id: 6, title: 'Cloud Infrastructure Summit', date: 'March 15, 2026', category: 'Summit', description: 'Expert-led sessions on cloud architecture, DevOps practices, security, and scaling strategies.', location: 'Lalitpur', attendees: '100+' },
];

const EventCard = ({ event, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.08 }}
    className="gold-card-hover overflow-hidden flex flex-col"
  >
    {/* Image */}
    <div className="relative w-full h-44 shrink-0 overflow-hidden">
      {event.image_url ? (
        <img
          src={event.image_url}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0D0D0D, #1A1510)' }}
        >
          <Calendar className="w-10 h-10 opacity-20" style={{ color: '#D4A853' }} />
        </div>
      )}
      {/* Category badge over image */}
      <span
        className="absolute top-3 right-3 text-[10px] font-medium px-2.5 py-1 rounded-full"
        style={{ background: '#080808CC', color: '#D4A853', border: '1px solid #D4A85340', backdropFilter: 'blur(6px)' }}
      >
        {event.category}
      </span>
    </div>

    {/* Content */}
    <div className="p-5 flex flex-col flex-1">
      <h3 className="text-sm font-semibold text-text-primary leading-snug mb-3">{event.title}</h3>
      <p className="text-text-secondary text-xs leading-relaxed mb-4 flex-1">{event.description}</p>
      <div className="space-y-1.5 mb-4">
        <div className="flex items-center gap-2 text-text-muted text-xs">
          <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4A853' }} />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 text-text-muted text-xs">
          <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4A853' }} />
          <span>{event.location}</span>
        </div>
        {event.attendees && (
          <div className="flex items-center gap-2 text-text-muted text-xs">
            <Users className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4A853' }} />
            <span>{event.attendees} attendees</span>
          </div>
        )}
      </div>
      {event.id && (
        <Link
          to={`/events/${event.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
          style={{ color: '#D4A853' }}
        >
          View Details <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  </motion.div>
);

const Events = () => {
  const [upcoming, setUpcoming] = useState(defaultUpcoming);
  const [past, setPast] = useState(defaultPast);
  const [tab, setTab] = useState('upcoming');

  useEffect(() => {
    axios.get(`${API_BASE}/api/events/`).then(r => {
      const events = Array.isArray(r.data) ? r.data : [];
      if (!events.length) return;
      const now = new Date();
      const parsed = events.map(e => ({
        ...e,
        date: new Date(e.event_date).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' }),
        category: e.category || 'Event',
        attendees: e.attendees || '',
      }));
      const up = parsed.filter(e => new Date(e.event_date) >= now).sort((a, b) => new Date(a.event_date) - new Date(b.event_date));
      const ps = parsed.filter(e => new Date(e.event_date) < now).sort((a, b) => new Date(b.event_date) - new Date(a.event_date));
      if (up.length) setUpcoming(up);
      if (ps.length) setPast(ps);
    }).catch(() => {});
  }, []);

  const current = tab === 'upcoming' ? upcoming : past;

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="section-label block mb-4">Events</span>
          <h1 className="section-title mb-6">
            Events & <span className="gold-text">Conferences</span>
          </h1>
          <p className="section-subtitle">
            Join us at industry-leading events, workshops, and webinars on AI and digital innovation.
          </p>
        </motion.div>

        <div className="divider mb-10" />

        {/* Tab toggle */}
        <div className="flex gap-2 mb-10">
          {['upcoming', 'past'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize"
              style={
                tab === t
                  ? { background: '#D4A85315', color: '#D4A853', border: '1px solid #D4A85340' }
                  : { background: 'transparent', color: '#A89880', border: '1px solid #222' }
              }
            >
              {t === 'upcoming' ? 'Upcoming Events' : 'Past Events'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {current.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
