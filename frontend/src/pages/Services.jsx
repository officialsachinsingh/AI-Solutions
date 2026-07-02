import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Code2, Cpu, Database, LineChart, Shield, Globe, Brain, Zap, Cloud, Lock, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API = 'http://localhost:8000';

// Map icon_name from backend to Lucide components
const iconComponents = {
  Bot, Code2, Cpu, Database, LineChart, Shield, Globe, Brain,
  Zap, Cloud, Lock, Search,
};

const fallbackFeatures = [
  'Initial consultation & discovery',
  'Custom solution design',
  'Agile development cycles',
  'Post-launch support',
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
};

const Skeleton = () => (
  <div className="gold-card p-8 animate-pulse">
    <div className="w-12 h-12 rounded-xl bg-surface mb-6" />
    <div className="h-4 bg-surface rounded w-2/3 mb-3" />
    <div className="space-y-2">
      <div className="h-3 bg-surface rounded w-full" />
      <div className="h-3 bg-surface rounded w-5/6" />
      <div className="h-3 bg-surface rounded w-4/6" />
    </div>
  </div>
);

const Services = () => {
  const [services, setServices] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    axios.get(`${API}/api/services/`)
      .then(r => { setServices(r.data || []); setStatus('loaded'); })
      .catch(() => setStatus('error'));
  }, []);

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
          <span className="section-label block mb-4">Our Services</span>
          <h1 className="section-title mb-6">
            End-to-End <span className="gold-text">AI Solutions</span>
          </h1>
          <p className="section-subtitle">
            From strategy to deployment, we deliver the full spectrum of AI and software services your business needs to compete and lead.
          </p>
        </motion.div>

        <div className="divider mb-16" />

        {/* Loading */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        )}

        {/* Error */}
        {status === 'error' && (
          <div className="gold-card p-8 text-center text-text-secondary text-sm mb-20">
            Unable to load services. Please try again later.
          </div>
        )}

        {/* Loaded — no data */}
        {status === 'loaded' && services.length === 0 && (
          <div className="gold-card p-12 text-center text-text-secondary text-sm mb-20">
            No services listed yet. Check back soon!
          </div>
        )}

        {/* Loaded — with data */}
        {status === 'loaded' && services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
            {services.map((svc, i) => {
              const Icon = iconComponents[svc.icon_name] || Bot;
              const imageUrl = svc.image_url || (svc.image && `${API}${svc.image}`);
              return (
                <motion.div
                  key={svc.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="gold-card-hover flex flex-col overflow-hidden"
                >
                  {/* Service image if available */}
                  {imageUrl && (
                    <div className="h-40 overflow-hidden">
                      <img src={imageUrl} alt={svc.title} className="w-full h-full object-cover" />
                    </div>
                  )}

                  <div className="p-8 flex flex-col flex-1">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 shrink-0"
                      style={{ background: '#D4A85315', border: '1px solid #D4A85330' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: '#D4A853' }} />
                    </div>
                    <h3 className="text-base font-semibold text-text-primary mb-3">{svc.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-5 flex-1 line-clamp-4">
                      {svc.description}
                    </p>
                    <ul className="space-y-1.5 mb-6">
                      {fallbackFeatures.map(f => (
                        <li key={f} className="flex items-center gap-2 text-xs text-text-muted">
                          <span style={{ color: '#D4A853' }}>—</span>{f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/services/${svc.id}`}
                      className="outline-btn text-xs self-start mt-auto"
                    >
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gold-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
          style={{ border: '1px solid #D4A85330' }}
        >
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Not sure where to start?</h2>
            <p className="text-text-secondary text-sm max-w-md">
              Book a free 30-minute consultation and we'll map out the best approach for your specific goals.
            </p>
          </div>
          <Link to="/contact" className="gold-btn shrink-0">
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
