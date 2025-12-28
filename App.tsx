
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IntroOverlay from './components/IntroOverlay';
import ChatInterface from './components/ChatInterface';
import AnimatedBackground from './components/AnimatedBackground';

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Hide intro after 3.5 seconds
    const timer = setTimeout(() => setShowIntro(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <AnimatedBackground />
      
      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroOverlay key="intro" onComplete={() => setShowIntro(false)} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="h-full w-full"
          >
            <ChatInterface />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Footer / Credits */}
      {!showIntro && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 text-xs font-medium tracking-widest uppercase pointer-events-none select-none"
        >
          Created by <span className="text-cyan-400">Zeeshan Sanpal</span>
        </motion.div>
      )}
    </div>
  );
};

export default App;
