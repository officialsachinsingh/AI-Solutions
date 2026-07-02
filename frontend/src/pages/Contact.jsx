import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import axios from 'axios';

const Field = ({ label, required, children }) => (
  <div>
    <label className="block text-xs font-medium text-text-secondary mb-2">
      {label} {required && <span style={{ color: '#D4A853' }}>*</span>}
    </label>
    {children}
  </div>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    full_name: '', email: '', phone_number: '', company_name: '', country: '', job_title: '', job_details: '',
  });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (status === 'success') {
      const t = setTimeout(() => setStatus(null), 6000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    try {
      await axios.post('http://localhost:8000/api/inquiries/', formData);
      setStatus('success');
      setFormData({ full_name: '', email: '', phone_number: '', company_name: '', country: '', job_title: '', job_details: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="section-label block mb-4">Contact</span>
          <h1 className="section-title mb-6">
            Let's Start a <span className="gold-text">Conversation</span>
          </h1>
          <p className="section-subtitle">
            Tell us about your project and we'll get back to you within 24 hours with a tailored proposal.
          </p>
        </motion.div>

        <div className="divider mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-lg font-semibold text-text-primary mb-2">Get in Touch</h2>
              <p className="text-text-secondary text-sm leading-relaxed">
                Whether you have a clear project in mind or just exploring options, we're here to help you find the right solution.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'hello@ai-solutions.co.uk' },
                { icon: Phone, label: 'Phone', value: '+44 191 000 0000' },
                { icon: MapPin, label: 'Location', value: 'Sunderland, United Kingdom' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: '#D4A85312', border: '1px solid #D4A85325' }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: '#D4A853' }} />
                  </div>
                  <div>
                    <div className="text-xs text-text-muted">{label}</div>
                    <div className="text-sm text-text-secondary">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="gold-card p-5"
              style={{ border: '1px solid #D4A85325' }}
            >
              <p className="text-xs text-text-secondary leading-relaxed">
                <span className="text-text-primary font-medium block mb-1">Response Time</span>
                We typically respond within 24 hours on business days. For urgent enquiries, please call us directly.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="gold-card p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle className="w-14 h-14 mb-5" style={{ color: '#D4A853' }} />
                  <h3 className="text-xl font-semibold text-text-primary mb-2">Inquiry Sent!</h3>
                  <p className="text-text-secondary text-sm max-w-xs">
                    Thank you for reaching out. We'll review your inquiry and get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Field label="Full Name" required>
                    <input required type="text" name="full_name" value={formData.full_name} onChange={handleChange} className="input-field" placeholder="John Smith" />
                  </Field>
                  <Field label="Email Address" required>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="john@company.com" />
                  </Field>
                  <Field label="Phone Number">
                    <input type="tel" name="phone_number" value={formData.phone_number} onChange={handleChange} className="input-field" placeholder="+44 ..." />
                  </Field>
                  <Field label="Company Name">
                    <input type="text" name="company_name" value={formData.company_name} onChange={handleChange} className="input-field" placeholder="Your Company" />
                  </Field>
                  <Field label="Country">
                    <input type="text" name="country" value={formData.country} onChange={handleChange} className="input-field" placeholder="United Kingdom" />
                  </Field>
                  <Field label="Job Title">
                    <input type="text" name="job_title" value={formData.job_title} onChange={handleChange} className="input-field" placeholder="CTO, Founder, ..." />
                  </Field>
                  <div className="md:col-span-2">
                    <Field label="Job Details" required>
                      <textarea
                        required
                        name="job_details"
                        rows={5}
                        value={formData.job_details}
                        onChange={handleChange}
                        className="input-field resize-none"
                        placeholder="Describe your job, project goals, and any specific requirements..."
                      />
                    </Field>
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="gold-btn w-full py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? 'Sending…' : (
                        <><Send className="w-4 h-4" /> Send Inquiry</>
                      )}
                    </button>
                    {status === 'error' && (
                      <p className="text-red-400 text-xs text-center mt-3">Something went wrong. Please try again.</p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
