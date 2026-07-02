import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:8000';

const PortfolioCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false);
  const imageUrl = project.image_url || (project.image && `${API_BASE}${project.image}`);
  const description = project.description || '';
  const preview = description.length > 110 ? `${description.slice(0, 110)}…` : description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08 }}
      className="gold-card-hover overflow-hidden flex flex-col"
    >
      <div className="relative h-52 overflow-hidden bg-card">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #0D0B08, #1A1510)' }}
          >
            <span className="text-3xl font-bold gold-text">{project.title?.[0]}</span>
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, #080808cc 0%, transparent 50%)' }}
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-base font-semibold text-text-primary mb-2">{project.title}</h3>
        <p className="text-text-secondary text-xs leading-relaxed mb-3 flex-1">
          {expanded ? description : preview}
        </p>
        {description.length > 110 && (
          <button
            onClick={() => setExpanded(v => !v)}
            className="text-xs mb-3 self-start"
            style={{ color: '#D4A853' }}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
        <div className="flex gap-4 pt-3 flex-wrap" style={{ borderTop: '1px solid #1A1A1A' }}>
          <Link
            to={`/portfolio/${project.id}`}
            className="flex items-center gap-1.5 text-xs font-medium transition-colors"
            style={{ color: '#D4A853' }}
          >
            <ArrowRight className="w-3.5 h-3.5" /> View Details
          </Link>
          {project.project_link && (
            <a
              href={project.project_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Live Site
            </a>
          )}
          {project.video_url && (
            <a
              href={project.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              <Play className="w-3.5 h-3.5" /> Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Skeleton = () => (
  <div className="gold-card overflow-hidden animate-pulse">
    <div className="h-52 bg-surface" />
    <div className="p-6 space-y-2">
      <div className="h-4 bg-surface rounded w-3/4" />
      <div className="h-3 bg-surface rounded w-full" />
      <div className="h-3 bg-surface rounded w-2/3" />
    </div>
  </div>
);

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    axios.get(`${API_BASE}/api/portfolio/`)
      .then(r => { setProjects(r.data || []); setStatus('loaded'); })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="section-label block mb-4">Our Work</span>
          <h1 className="section-title mb-6">
            Featured <span className="gold-text">Projects</span>
          </h1>
          <p className="section-subtitle">
            A selection of our most impactful work across AI, automation, and web development.
          </p>
        </motion.div>

        <div className="divider mb-12" />

        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        )}

        {status === 'error' && (
          <div className="gold-card p-8 text-center text-text-secondary text-sm">
            Unable to load projects. Please try again later.
          </div>
        )}

        {status === 'loaded' && projects.length === 0 && (
          <div className="gold-card p-12 text-center text-text-secondary text-sm">
            No projects yet. Check back soon!
          </div>
        )}

        {status === 'loaded' && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <PortfolioCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
