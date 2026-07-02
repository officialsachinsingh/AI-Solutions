import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, ArrowUpRight } from 'lucide-react';
import axios from 'axios';

const API = 'http://localhost:8000';

const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postRes, allRes] = await Promise.all([
          axios.get(`${API}/api/blog/${id}/`),
          axios.get(`${API}/api/blog/`),
        ]);
        setPost(postRes.data);
        setRelated(allRes.data.filter(p => p.id !== Number(id)).slice(0, 3));
        setStatus('loaded');
      } catch {
        setStatus('error');
      }
    };
    fetchData();
  }, [id]);

  if (status === 'loading') return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-6 animate-pulse space-y-6">
      <div className="h-4 bg-surface rounded w-32" />
      <div className="h-10 bg-surface rounded w-3/4" />
      <div className="h-56 bg-surface rounded-2xl" />
      <div className="space-y-2">
        {[...Array(6)].map((_, i) => <div key={i} className="h-4 bg-surface rounded" style={{ width: `${90 - i * 5}%` }} />)}
      </div>
    </div>
  );

  if (status === 'error') return (
    <div className="pt-32 text-center">
      <p className="text-text-secondary mb-4">Article not found.</p>
      <Link to="/blog" className="outline-btn inline-flex">← Back to Blog</Link>
    </div>
  );

  const imageUrl = post.cover_image_url || (post.cover_image && `${API}${post.cover_image}`);
  const publishDate = new Date(post.published_at).toLocaleDateString('en-GB', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
  const paragraphs = post.content.split('\n').filter(Boolean);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">

        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-text-muted text-xs hover:text-gold transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="section-label block mb-3">Article</span>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-text-muted text-xs">
              <Calendar className="w-3.5 h-3.5" style={{ color: '#D4A853' }} />
              {publishDate}
            </div>
            {post.article_url && (
              <a
                href={post.article_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                style={{ color: '#D4A853' }}
              >
                Read on original source <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </motion.div>

        <div className="divider mb-10" />

        {/* Cover image */}
        {imageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10"
          >
            <img
              src={imageUrl}
              alt={post.title}
              className="w-full h-64 md:h-80 object-cover rounded-2xl"
              style={{ border: '1px solid #222' }}
            />
          </motion.div>
        )}

        {/* Article body */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-14 max-w-3xl"
        >
          {paragraphs.length > 1 ? (
            <div className="space-y-5">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-text-secondary text-sm leading-relaxed">{p}</p>
              ))}
            </div>
          ) : (
            <p className="text-text-secondary text-sm leading-relaxed">{post.content}</p>
          )}
        </motion.article>

        {/* Related posts */}
        {related.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="divider mb-8" />
            <h2 className="text-lg font-semibold text-text-primary mb-6">More Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(p => {
                const img = p.cover_image_url || (p.cover_image && `${API}${p.cover_image}`);
                const date = new Date(p.published_at).toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' });
                return (
                  <Link key={p.id} to={`/blog/${p.id}`} className="gold-card-hover overflow-hidden block">
                    <div className="h-32 bg-card overflow-hidden">
                      {img
                        ? <img src={img} alt={p.title} className="w-full h-full object-cover" />
                        : <div className="w-full h-full" style={{ background: '#0D0B08' }} />
                      }
                    </div>
                    <div className="p-4">
                      <p className="text-text-muted text-[10px] mb-1">{date}</p>
                      <h3 className="text-xs font-semibold text-text-primary line-clamp-2">{p.title}</h3>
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

export default BlogDetail;
