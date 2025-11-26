import React, { useState } from 'react';
import { useAppState } from './context/AppState';
import { NavigationProvider } from './context/NavigationContext';
import Header from './components/Header';
import AllChatsPage from './pages/AllChatsPage';
import DecisionCanvas from './pages/DecisionCanvas';
import HistoryPage from './pages/HistoryPage';
import { AnimatePresence, motion } from 'framer-motion';

const App = () => {
  const { state } = useAppState();
  const [[page, direction], setPage] = useState([1, 0]); // Default to center page (1)

  const paginate = (newDirection) => {
    const nextPage = page + newDirection;
    if (nextPage >= 0 && nextPage <= 2) {
      setPage([nextPage, newDirection]);
    }
  };

  const setPageDirectly = (index) => {
    setPage([index, index > page ? 1 : -1]);
  };

  const pages = [
    <AllChatsPage key="chats" />,
    <DecisionCanvas key="canvas" />,
    <HistoryPage key="history" />
  ];

  // Swipe handlers
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  return (
    <NavigationProvider setPageDirectly={setPageDirectly}>
      <div className="app-wrapper">
        <div className="app-container">
          <Header currentQuestion={state.userQuery} />

          <main className="main-content">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={page}
                custom={direction}
                variants={{
                  enter: (direction) => ({
                    x: direction > 0 ? '100%' : '-100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)',
                    zIndex: 0
                  }),
                  center: {
                    zIndex: 1,
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)'
                  },
                  exit: (direction) => ({
                    zIndex: 0,
                    x: direction < 0 ? '100%' : '-100%',
                    opacity: 0,
                    scale: 0.95,
                    filter: 'blur(8px)'
                  })
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 },
                  filter: { duration: 0.2 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="relative-full"
              >
                {pages[page]}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Bottom Navigation */}
          <div className="nav-container">
            <div className="nav-pills glass-panel">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => setPageDirectly(index)}
                  className={`nav-dot ${page === index ? 'active' : ''}`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </NavigationProvider>
  );
};

export default App;

