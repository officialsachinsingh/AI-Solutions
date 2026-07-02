import { motion } from 'framer-motion';
import { Target, Zap, Shield, Globe, Lightbulb, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';

const API = 'http://localhost:8000';

const values = [
  { icon: Lightbulb, title: 'Innovation First', desc: 'We push boundaries and embrace emerging technologies to deliver solutions that lead the market.' },
  { icon: Target, title: 'Results Driven', desc: 'Every engagement is measured against real business outcomes — not just deliverables.' },
  { icon: Shield, title: 'Trusted Partner', desc: 'We build lasting relationships through transparency, integrity, and consistent delivery.' },
  { icon: Zap, title: 'Rapid Execution', desc: 'Speed without compromise. We iterate fast and deliver quality at pace.' },
  { icon: Globe, title: 'Global Mindset', desc: 'Serving clients across industries and geographies with culturally aware solutions.' },
  { icon: Heart, title: 'Client Obsessed', desc: 'Our success is defined entirely by yours. Your goals are our goals.' },
];

const stats = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '250+', label: 'Happy Clients' },
  { value: '15+', label: 'Years Experience' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' } }),
};

const About = () => {
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    axios.get(`${API}/api/about/`).then(r => setAboutData(r.data[0] || null)).catch(() => {});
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
          <span className="section-label block mb-4">About Us</span>
          <h1 className="section-title mb-6">
            Building the <span className="gold-text">Intelligent Future</span>
          </h1>
          <p className="section-subtitle">
            {aboutData?.mission ||
              'AI-Solutions is a specialist technology firm dedicated to making artificial intelligence accessible and impactful for businesses of every size. Founded in Sunderland, we operate globally with a simple belief: great technology should create real human value.'}
          </p>
        </motion.div>

        <div className="divider mb-16" />

        {/* Mission + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label block mb-4">Our Mission</span>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-5 leading-snug">
              Democratising AI for Every Business
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              We believe AI should not be a privilege of Fortune 500 companies. Our mission is to bring the power of intelligent automation and machine learning to businesses of all sizes — translating complex technology into tangible competitive advantage.
            </p>
            <p className="text-text-secondary text-sm leading-relaxed">
              From initial consultation to production deployment, we stay close to every project, ensuring the technology we deliver truly serves the people using it.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full h-80 rounded-2xl overflow-hidden" style={{ border: '1px solid #D4A85325' }}>
              <img
                src={
                  aboutData?.hero_image
                    ? `${API}${aboutData.hero_image}`
                    : 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop'
                }
                alt="About AI-Solutions — team working on AI"
                className="w-full h-full object-cover"
              />
              {/* gold overlay tint */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, #080808aa 0%, #0D0B0860 50%, transparent 100%)' }}
              />
              {/* bottom label */}
              <div className="absolute bottom-0 left-0 right-0 p-5"
                style={{ background: 'linear-gradient(to top, #080808ee, transparent)' }}>
                <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#D4A853' }}>
                  Open Source AI Development
                </div>
                <div className="text-text-secondary text-xs mt-1">Building intelligent systems for a better tomorrow</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px mb-20"
          style={{ background: '#1A1A1A', border: '1px solid #1A1A1A', borderRadius: '16px', overflow: 'hidden' }}
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center justify-center py-8 bg-background">
              <div className="text-3xl font-bold gold-text mb-1">{value}</div>
              <div className="text-text-muted text-xs tracking-wide">{label}</div>
            </div>
          ))}
        </div>

        {/* Team photo strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 relative rounded-2xl overflow-hidden"
          style={{ height: '260px', border: '1px solid #D4A85320' }}
        >
          <img
            src={
              aboutData?.team_photo
                ? `${API}${aboutData.team_photo}`
                : 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1400&h=400&fit=crop'
            }
            alt="OSAID Team"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'linear-gradient(90deg, #080808cc 0%, #08080890 40%, #08080850 70%, #080808cc 100%)' }}
          >
            <div className="text-center">
              <span className="section-label block mb-3">Our People</span>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
                A Team Passionate About <span className="gold-text">AI & Impact</span>
              </h2>
              <p className="text-text-secondary text-sm mt-3 max-w-md mx-auto">
                Researchers, engineers, and strategists united by a single purpose — making AI work for everyone.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="section-label block mb-3">Our Values</span>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary">What We Stand For</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="gold-card p-6"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: '#D4A85312', border: '1px solid #D4A85325' }}
                >
                  <Icon className="w-4 h-4" style={{ color: '#D4A853' }} />
                </div>
                <h3 className="text-sm font-semibold text-text-primary mb-2">{title}</h3>
                <p className="text-text-secondary text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gold-card p-10 text-center"
          style={{ border: '1px solid #D4A85330' }}
        >
          <h2 className="text-2xl font-bold text-text-primary mb-3">Ready to Transform Your Business?</h2>
          <p className="text-text-secondary text-sm mb-6 max-w-md mx-auto">
            Let's explore how AI-Solutions can accelerate your growth and unlock new possibilities.
          </p>
          <Link to="/contact" className="gold-btn">
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
