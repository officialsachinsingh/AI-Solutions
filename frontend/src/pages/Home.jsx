import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Award, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:8000';

// Premium hero image from Pexels — futuristic digital interface
const HERO_IMG = 'https://images.pexels.com/photos/27141313/pexels-photo-27141313.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const stats = [
  { value: '500+', label: 'Projects Delivered', icon: Award },
  { value: '250+', label: 'Clients Worldwide', icon: Users },
  { value: '98%', label: 'Client Satisfaction', icon: TrendingUp },
];

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const imgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    axios.get(`${API}/api/services/`).then(r => setServices(r.data.slice(0, 3))).catch(() => {});
    axios.get(`${API}/api/portfolio/`).then(r => setPortfolio(r.data.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col">

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">

        {/* Layered background */}
        <div className="absolute inset-0 z-0">
          {/* Parallax hero image — right half */}
          <motion.div
            style={{ y: imgY, opacity: imgOpacity }}
            className="absolute inset-0"
          >
            <img
              src={HERO_IMG}
              alt="Futuristic AI interface"
              className="absolute right-0 top-0 h-full w-full md:w-[60%] object-cover"
              style={{ objectPosition: 'center' }}
            />
            {/* Left-fade overlay so text stays readable */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to right, #080808 35%, #080808cc 55%, #08080850 75%, transparent 100%)',
              }}
            />
          </motion.div>

          {/* Subtle gold radial glow behind text */}
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 50% 60% at 20% 50%, #D4A85310 0%, transparent 65%)' }}
          />

          {/* Fine grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: `linear-gradient(#D4A853 1px, transparent 1px), linear-gradient(to right, #D4A853 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 w-full">
          <div className="max-w-2xl">
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
              <span className="section-label mb-5 block">Open Source AI Development</span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-bold leading-[1.04] tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.6rem, 6vw, 4.5rem)' }}
            >
              Redefining What's<br />
              <span className="gold-text">Possible With AI</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="section-subtitle max-w-lg mb-10 text-base"
            >
              We transform ambitious ideas into intelligent software. From rapid AI prototyping
              to full-scale enterprise automation — engineered for the future, delivered today.
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-3"
            >
              <Link to="/services" className="gold-btn">
                Explore Solutions <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/portfolio" className="outline-btn">
                <Play className="w-4 h-4" /> View Our Work
              </Link>
            </motion.div>
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-px max-w-2xl"
            style={{ background: '#D4A85320', borderRadius: '14px', overflow: 'hidden' }}
          >
            {stats.map(({ value, label, icon: Icon }, i) => (
              <div
                key={label}
                className="flex items-center gap-4 px-7 py-5"
                style={{ background: i === 1 ? '#0E0B08' : '#080808' }}
              >
                <Icon className="w-4 h-4 shrink-0" style={{ color: '#D4A853' }} />
                <div>
                  <div className="text-xl font-bold gold-text leading-none">{value}</div>
                  <div className="text-[11px] text-text-muted mt-1">{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <div className="text-text-muted text-[10px] tracking-widest uppercase">Scroll</div>
          <div className="w-px h-12 overflow-hidden" style={{ background: '#222' }}>
            <motion.div
              className="w-px h-6"
              style={{ background: '#D4A853' }}
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </section>

      {/* ── Services preview ──────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: '#0A0A0A' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
          >
            <div>
              <span className="section-label block mb-3">What We Do</span>
              <h2 className="section-title max-w-lg">
                Solutions That Drive<br />Real Business Impact
              </h2>
            </div>
            <Link to="/services" className="outline-btn self-start md:self-auto shrink-0">
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {services.length > 0
              ? services.map((svc, i) => {
                  const img = svc.image_url || (svc.image && `${API}${svc.image}`);
                  return (
                    <motion.div
                      key={svc.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="gold-card-hover overflow-hidden flex flex-col"
                    >
                      {img && (
                        <div className="h-44 overflow-hidden">
                          <img src={img} alt={svc.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                        </div>
                      )}
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-base font-semibold text-text-primary mb-2">{svc.title}</h3>
                        <p className="text-text-secondary text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
                          {svc.description}
                        </p>
                        <Link to={`/services/${svc.id}`} className="text-xs font-medium flex items-center gap-1.5 transition-colors" style={{ color: '#D4A853' }}>
                          Learn More <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  );
                })
              : [0, 1, 2].map(i => (
                  <div key={i} className="gold-card h-64 animate-pulse bg-surface" />
                ))
            }
          </div>
        </div>
      </section>

      {/* ── Portfolio preview ─────────────────────────────────────────────── */}
      {portfolio.length > 0 && (
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
            >
              <div>
                <span className="section-label block mb-3">Recent Work</span>
                <h2 className="section-title max-w-lg">Featured Projects</h2>
              </div>
              <Link to="/portfolio" className="outline-btn self-start md:self-auto shrink-0">
                Full Portfolio <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {portfolio.map((proj, i) => {
                const img = proj.image_url || (proj.image && `${API}${proj.image}`);
                return (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="gold-card-hover overflow-hidden group"
                  >
                    <div className="relative h-48 overflow-hidden bg-card">
                      {img
                        ? <img src={img} alt={proj.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        : <div className="w-full h-full flex items-center justify-center" style={{ background: '#0D0B08' }}><span className="text-3xl font-bold gold-text">{proj.title?.[0]}</span></div>
                      }
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4" style={{ background: 'linear-gradient(to top, #080808dd, transparent)' }}>
                        <Link to={`/portfolio/${proj.id}`} className="gold-btn text-xs">
                          View Details <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-sm font-semibold text-text-primary mb-1 line-clamp-1">{proj.title}</h3>
                      <p className="text-text-muted text-xs line-clamp-2">{proj.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: '#0A0A0A' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center"
            style={{
              background: 'linear-gradient(135deg, #0D0B08 0%, #161410 100%)',
              border: '1px solid #D4A85330',
            }}
          >
            {/* Decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full blur-3xl pointer-events-none" style={{ background: '#D4A85310' }} />

            <div className="relative z-10">
              <span className="section-label block mb-4">Ready to Start?</span>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4 max-w-xl mx-auto leading-tight">
                Let's Build Something<br /><span className="gold-text">Extraordinary Together</span>
              </h2>
              <p className="text-text-secondary mb-8 max-w-md mx-auto text-sm">
                Tell us about your challenge. Our team is ready to design a solution tailored to your needs.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="gold-btn">
                  Start a Conversation <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/about" className="outline-btn">
                  About OSAID
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
