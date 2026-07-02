import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Inner Carousel Component for individual event sections
const CarouselSection = ({ events, sectionTitle }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  const itemsPerView = 3;
  const totalSlides = Math.ceil(events.length / itemsPerView);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoplay, totalSlides]);

  const startIndex = currentIndex * itemsPerView;
  const visibleEvents = events.slice(startIndex, startIndex + itemsPerView);

  return (
    <div className="w-1/2 flex-shrink-0 px-4">
      <div className="w-full">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-white mb-12 text-center"
        >
          {sectionTitle}
        </motion.h2>

        {/* Carousel Container */}
        <div className="relative">
          {/* Events Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleEvents.map((event, index) => {
                const isExpanded = expandedId === event.id;
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card p-8 rounded-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
                  >
                    {/* Date Badge */}
                    <div className="inline-flex items-center gap-2 mb-4 w-fit">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/50">
                        {event.date}
                      </span>
                    </div>

                    {/* Event Title */}
                    <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>

                    {/* Event Type Tag */}
                    <div className="flex gap-2 mb-4">
                      <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-300 border border-white/20">
                        {event.category || 'Event'}
                      </span>
                    </div>

                    {/* Description with See More/See Less */}
                    <div className="text-gray-400 text-sm mb-4 flex-grow">
                      {isExpanded ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          {event.description}
                        </motion.div>
                      ) : (
                        <p>{event.description.substring(0, 120)}...</p>
                      )}
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : event.id)}
                        className="text-primary hover:text-secondary transition-colors font-medium mt-2 text-sm"
                      >
                        {isExpanded ? 'See less' : 'See more...'}
                      </button>
                    </div>

                    {/* Event Details */}
                    <div className="space-y-2 text-sm text-gray-400 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="text-primary">📍</span>
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-secondary">👥</span>
                        <span>{event.attendees ? `${event.attendees} Attendees` : 'TBD attendees'}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
};

// Slide Window Wrapper Component
const EventCarousel = ({ upcomingEvents, pastEvents }) => {
  const [activeView, setActiveView] = useState('upcoming');

  // Calculate x offset: 0 for upcoming, -50% for past
  const xOffset = activeView === 'upcoming' ? 0 : -50;

  const handleDragEnd = (info) => {
    // Snap to the nearest view based on swipe distance and velocity
    const swipeThreshold = 50;
    const swipeVelocityThreshold = 500;

    if (
      info.offset.x < -swipeThreshold ||
      info.velocity.x < -swipeVelocityThreshold
    ) {
      setActiveView('past');
    } else if (
      info.offset.x > swipeThreshold ||
      info.velocity.x > swipeVelocityThreshold
    ) {
      setActiveView('upcoming');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Toggle Switch */}
      <div className="flex justify-center mb-8 mt-8">
        <div className="glass-card p-1 rounded-full flex gap-1 border border-white/20">
          <button
            onClick={() => setActiveView('upcoming')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeView === 'upcoming'
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Upcoming Events
          </button>
          <button
            onClick={() => setActiveView('past')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeView === 'past'
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Past Events
          </button>
        </div>
      </div>

      {/* Slide Window Container */}
      <div className="w-full overflow-hidden bg-gradient-to-b from-surface/20 to-transparent py-8">
        {/* Track - Motion Div for sliding */}
        <motion.div
          drag="x"
          dragConstraints={{ left: -100, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          animate={{ x: `${xOffset}%` }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            mass: 1,
          }}
          className="flex w-[200%]"
        >
          {/* Upcoming Events Section */}
          <CarouselSection events={upcomingEvents} sectionTitle="Upcoming Events" />

          {/* Past Events Section */}
          <CarouselSection events={pastEvents} sectionTitle="Past Events" />
        </motion.div>
      </div>

      {/* View Indicator Dots */}
      <div className="flex justify-center gap-3 mt-8">
        <motion.button
          onClick={() => setActiveView('upcoming')}
          className={`h-2 rounded-full transition-all ${
            activeView === 'upcoming'
              ? 'bg-primary w-8'
              : 'bg-white/20 w-2 hover:bg-white/40'
          }`}
          layoutId="indicator"
        />
        <motion.button
          onClick={() => setActiveView('past')}
          className={`h-2 rounded-full transition-all ${
            activeView === 'past'
              ? 'bg-primary w-8'
              : 'bg-white/20 w-2 hover:bg-white/40'
          }`}
          layoutId="indicator2"
        />
      </div>
    </div>
  );
};

export default EventCarousel;
