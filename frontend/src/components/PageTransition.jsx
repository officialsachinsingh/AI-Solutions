import { motion } from 'framer-motion';

const pageTransitionVariants = {
  initial: {
    opacity: 0,
    scale: 0.97,
    y: 24,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: -24,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const PageTransition = ({ children }) => (
  <motion.div
    className="page-transition"
    initial="initial"
    animate="animate"
    exit="exit"
    variants={pageTransitionVariants}
    style={{ minHeight: 'calc(100vh - 5rem)', transformOrigin: 'top center' }}
  >
    {children}
  </motion.div>
);

export default PageTransition;
