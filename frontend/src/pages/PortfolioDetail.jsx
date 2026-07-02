import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Play, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API = 'http://localhost:8000';

const PortfolioDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, allRes] = await Promise.all([
          axios.get(`${API}/api/portfolio/${id}/`),
          axios.get(`${API}/api/portfolio/`),
        ]);
        setProject(projRes.data);
        setRelated(allRes.data.filter(p => p.id !== Number(id)).slice(0, 3));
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
      <div className="h-80 bg-surface rounded-2xl" />
      <div className="space-y-3">
        <div className="h-4 bg-surface rounded w-full" />
        <div className="h-4 bg-surface rounded w-4/5" />
      </div>
    </div>
  );

  if (status === 'error') return (
    <div className="pt-32 text-center">
      <p className="text-text-secondary mb-4">Project not found.</p>
      <Link to="/portfolio" className="outline-btn inline-flex">← Back to Portfolio</Link>
    </div>
  );

  const imageUrl = project.image_url || (project.image && `${API}${project.image}`);
  const paragraphs = project.description.split('\n').filter(Boolean);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-text-muted text-xs hover:text-gold transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="section-label block mb-3">Case Study</span>
          <h1 className="section-title mb-5">{project.title}</h1>
          <div className="flex flex-wrap gap-3">
            {project.project_link && (
              <a
                href={project.project_link}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-btn text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" /> View Live Project
              </a>
            )}
            {project.video_url && (
              <a
                href={project.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-btn text-xs"
              >
                <Play className="w-3.5 h-3.5" /> Watch Demo
              </a>
            )}
          </div>
        </motion.div>

        <div className="divider mb-10" />

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={project.title}
              className="w-full h-72 md:h-96 object-cover rounded-2xl"
              style={{ border: '1px solid #222' }}
            />
          ) : (
            <div
              className="w-full h-72 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #0D0B08, #1A1510)', border: '1px solid #D4A85325' }}
            >
              <span className="text-4xl font-bold gold-text">{project.title?.[0]}</span>
            </div>
          )}
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-16 max-w-3xl space-y-4"
        >
          <h2 className="text-lg font-semibold text-text-primary">Project Overview</h2>
          {paragraphs.length > 1 ? (
            paragraphs.map((p, i) => (
              <p key={i} className="text-text-secondary text-sm leading-relaxed">{p}</p>
            ))
          ) : (
            <p className="text-text-secondary text-sm leading-relaxed">{project.description}</p>
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gold-card p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-12"
          style={{ border: '1px solid #D4A85325' }}
        >
          <div>
            <h3 className="text-base font-semibold text-text-primary mb-1">Interested in a similar project?</h3>
            <p className="text-text-secondary text-xs">Let's discuss how we can build something like this for you.</p>
          </div>
          <Link to="/contact" className="gold-btn shrink-0 text-xs">
            Get in Touch <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        {/* Related */}
        {related.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="divider mb-8" />
            <h2 className="text-lg font-semibold text-text-primary mb-6">More Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(p => {
                const img = p.image_url || (p.image && `${API}${p.image}`);
                return (
                  <Link key={p.id} to={`/portfolio/${p.id}`} className="gold-card-hover overflow-hidden block">
                    <div className="h-36 bg-card overflow-hidden">
                      {img
                        ? <img src={img} alt={p.title} className="w-full h-full object-cover" />
                        : <div className="w-full h-full flex items-center justify-center" style={{ background: '#0D0B08' }}><span className="gold-text font-bold text-xl">{p.title?.[0]}</span></div>
                      }
                    </div>
                    <div className="p-4">
                      <h3 className="text-xs font-semibold text-text-primary line-clamp-1">{p.title}</h3>
                      <p className="text-text-muted text-xs mt-1 line-clamp-2">{p.description}</p>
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

export default PortfolioDetail;
