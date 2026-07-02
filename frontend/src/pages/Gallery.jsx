import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/gallery/')
      .then(r => r.json())
      .then(data => setPhotos(Array.isArray(data) ? data : data.results || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="section-label block mb-4">Gallery</span>
          <h1 className="section-title mb-6">
            Our <span className="gold-text">Visual Story</span>
          </h1>
          <p className="section-subtitle">
            A glimpse into our events, projects, and the moments that define AI-Solutions.
          </p>
        </motion.div>

        <div className="divider mb-12" />

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="gold-card h-64 animate-pulse bg-surface" />
            ))}
          </div>
        )}

        {!loading && photos.length === 0 && (
          <div className="gold-card p-12 text-center text-text-secondary text-sm">
            No photos in the gallery yet.
          </div>
        )}

        {!loading && photos.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {photos.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{ border: '1px solid #1A1A1A', height: '260px' }}
                onClick={() => setSelected(photo)}
              >
                <img
                  src={photo.image_url || photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5"
                  style={{ background: 'linear-gradient(to top, #080808ee 0%, #08080850 50%, transparent 100%)' }}
                >
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-text-primary">{photo.title}</h3>
                      {photo.description && (
                        <p className="text-text-secondary text-xs mt-0.5 line-clamp-1">{photo.description}</p>
                      )}
                    </div>
                    <ZoomIn className="w-5 h-5 shrink-0 ml-3" style={{ color: '#D4A853' }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.92)' }}
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 text-text-secondary hover:text-text-primary transition-colors p-2 rounded-lg"
              style={{ background: '#111', border: '1px solid #222' }}
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={e => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img
                src={selected.image_url || selected.image}
                alt={selected.title}
                className="w-full max-h-[70vh] object-contain rounded-xl"
              />
              <div className="mt-4 px-1">
                <h2 className="text-base font-semibold text-text-primary">{selected.title}</h2>
                {selected.description && (
                  <p className="text-text-secondary text-sm mt-1">{selected.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
