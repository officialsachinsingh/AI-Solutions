import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:8000';

const BlogCard = ({ post, index }) => {
  const imageUrl = post.cover_image_url || (post.cover_image && `${API_BASE}${post.cover_image}`);
  const publishDate = new Date(post.published_at).toLocaleDateString('en-GB', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08 }}
      className="gold-card-hover overflow-hidden flex flex-col group"
    >
      <div className="relative h-44 overflow-hidden bg-card">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #0D0B08, #1A1510)' }}
          >
            <span className="text-text-muted text-xs uppercase tracking-widest">No Image</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-text-muted text-xs mb-3">
          <Calendar className="w-3.5 h-3.5" />
          <span>{publishDate}</span>
        </div>
        <h3 className="text-sm font-semibold text-text-primary mb-2 line-clamp-2 leading-snug group-hover:text-gold transition-colors">
          {post.title}
        </h3>
        <p className="text-text-secondary text-xs leading-relaxed line-clamp-3 mb-4 flex-1">
          {post.content}
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <Link
            to={`/blog/${post.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
            style={{ color: '#D4A853' }}
          >
            Read More <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          {post.article_url && (
            <a
              href={post.article_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
            >
              Source <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Skeleton = () => (
  <div className="gold-card overflow-hidden animate-pulse">
    <div className="h-44 bg-surface" />
    <div className="p-6 space-y-2">
      <div className="h-3 bg-surface rounded w-1/3" />
      <div className="h-4 bg-surface rounded w-full" />
      <div className="h-3 bg-surface rounded w-4/5" />
      <div className="h-3 bg-surface rounded w-2/3" />
    </div>
  </div>
);

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    axios.get(`${API_BASE}/api/blog/`)
      .then(r => { setPosts(r.data || []); setStatus('loaded'); })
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
          <span className="section-label block mb-4">Insights</span>
          <h1 className="section-title mb-6">
            Latest <span className="gold-text">Articles & Updates</span>
          </h1>
          <p className="section-subtitle">
            Stay ahead with perspectives on AI, automation, and the future of intelligent software.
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
            Unable to load articles. Please try again later.
          </div>
        )}

        {status === 'loaded' && posts.length === 0 && (
          <div className="gold-card p-12 text-center text-text-secondary text-sm">
            No articles published yet. Check back soon!
          </div>
        )}

        {status === 'loaded' && posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
