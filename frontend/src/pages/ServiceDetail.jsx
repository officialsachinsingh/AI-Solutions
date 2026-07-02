import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import axios from 'axios';

const API = 'http://localhost:8000';

// Map icon_name strings from the backend to simple visual labels
const iconMap = {
  Bot: '🤖', Code2: '💻', Cpu: '⚙️', Database: '🗄️',
  LineChart: '📈', Shield: '🛡️', Globe: '🌐', Brain: '🧠',
  Zap: '⚡', Cloud: '☁️', Lock: '🔒', Search: '🔍',
};

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [svcRes, allRes] = await Promise.all([
          axios.get(`${API}/api/services/${id}/`),
          axios.get(`${API}/api/services/`),
        ]);
        setService(svcRes.data);
        setRelated(allRes.data.filter(s => s.id !== Number(id)).slice(0, 3));
        setStatus('loaded');
      } catch {
        setStatus('error');
      }
    };
    fetchData();
  }, [id]);

  if (status === 'loading') return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-6">
      <div className="animate-pulse space-y-6">
        <div className="h-4 bg-surface rounded w-32" />
        <div className="h-10 bg-surface rounded w-2/3" />
        <div className="h-64 bg-surface rounded-2xl" />
        <div className="space-y-3">
          <div className="h-4 bg-surface rounded w-full" />
          <div className="h-4 bg-surface rounded w-5/6" />
          <div className="h-4 bg-surface rounded w-4/6" />
        </div>
      </div>
    </div>
  );

  if (status === 'error') return (
    <div className="pt-32 text-center">
      <p className="text-text-secondary mb-4">Service not found.</p>
      <Link to="/services" className="outline-btn inline-flex">← Back to Services</Link>
    </div>
  );

  const imageUrl = service.image_url || (service.image && `${API}${service.image}`);
  const icon = iconMap[service.icon_name] || '✦';

  // Split description into paragraphs for richer display
  const paragraphs = service.description.split('\n').filter(Boolean);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-text-muted text-xs hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Services
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5"
            style={{ background: '#D4A85315', border: '1px solid #D4A85330' }}
          >
            {icon}
          </div>
          <span className="section-label block mb-3">Service</span>
          <h1 className="section-title mb-4">{service.title}</h1>
        </motion.div>

        <div className="divider mb-10" />

        {/* Image */}
        {imageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10"
          >
            <img
              src={imageUrl}
              alt={service.title}
              className="w-full h-64 md:h-80 object-cover rounded-2xl"
              style={{ border: '1px solid #222' }}
            />
          </motion.div>
        )}

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16"
        >
          {/* Description */}
          <div className="lg:col-span-2 space-y-4">
            {paragraphs.length > 1 ? (
              paragraphs.map((p, i) => (
                <p key={i} className="text-text-secondary text-sm leading-relaxed">{p}</p>
              ))
            ) : (
              <p className="text-text-secondary text-sm leading-relaxed">{service.description}</p>
            )}
          </div>

          {/* Side panel */}
          <div className="space-y-4">
            <div className="gold-card p-6" style={{ border: '1px solid #D4A85325' }}>
              <h3 className="text-sm font-semibold text-text-primary mb-4">What's Included</h3>
              <ul className="space-y-3">
                {[
                  'Initial consultation & discovery',
                  'Custom solution design',
                  'Agile development cycles',
                  'Testing & quality assurance',
                  'Deployment & handover',
                  'Post-launch support',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-text-secondary">
                    <CheckCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: '#D4A853' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="gold-card p-5 text-center" style={{ border: '1px solid #D4A85320' }}>
              <p className="text-xs text-text-secondary mb-3">Ready to get started?</p>
              <Link to="/contact" className="gold-btn w-full justify-center text-xs">
                Request a Quote <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Related services */}
        {related.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="divider mb-8" />
            <h2 className="text-lg font-semibold text-text-primary mb-6">Other Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(s => (
                <Link key={s.id} to={`/services/${s.id}`} className="gold-card-hover p-5 block">
                  <div className="text-xl mb-3">{iconMap[s.icon_name] || '✦'}</div>
                  <h3 className="text-sm font-semibold text-text-primary mb-1">{s.title}</h3>
                  <p className="text-xs text-text-muted line-clamp-2">{s.description}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ServiceDetail;
