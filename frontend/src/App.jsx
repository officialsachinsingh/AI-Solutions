import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import PortfolioDetail from './pages/PortfolioDetail';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import ChatbotWidget from './components/ChatbotWidget';

const PageWrap = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Layout />}>
            <Route index element={<PageWrap><Home /></PageWrap>} />
            <Route path="about" element={<PageWrap><About /></PageWrap>} />

            <Route path="services" element={<PageWrap><Services /></PageWrap>} />
            <Route path="services/:id" element={<PageWrap><ServiceDetail /></PageWrap>} />

            <Route path="portfolio" element={<PageWrap><Portfolio /></PageWrap>} />
            <Route path="portfolio/:id" element={<PageWrap><PortfolioDetail /></PageWrap>} />

            <Route path="blog" element={<PageWrap><Blog /></PageWrap>} />
            <Route path="blog/:id" element={<PageWrap><BlogDetail /></PageWrap>} />

            <Route path="events" element={<PageWrap><Events /></PageWrap>} />
            <Route path="events/:id" element={<PageWrap><EventDetail /></PageWrap>} />

            <Route path="gallery" element={<PageWrap><Gallery /></PageWrap>} />
            <Route path="testimonials" element={<PageWrap><Testimonials /></PageWrap>} />
            <Route path="contact" element={<PageWrap><Contact /></PageWrap>} />
          </Route>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </AnimatePresence>
      <ChatbotWidget />
    </>
  );
}

export default App;
