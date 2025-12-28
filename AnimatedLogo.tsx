
import React from 'react';
import { motion } from 'framer-motion';

const AnimatedLogo: React.FC<{ size?: number }> = ({ size = 32 }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center space-x-2 cursor-default"
    >
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border border-cyan-500/30 rounded-lg"
        ></motion.div>
        <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/40 rounded-lg flex items-center justify-center relative overflow-hidden">
          <motion.div
            animate={{ 
              opacity: [0.4, 1, 0.4],
              scale: [0.8, 1.1, 0.8] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-4 h-4 bg-cyan-400 rounded-sm"
          ></motion.div>
        </div>
      </div>
      <span className="text-xl font-black tracking-tighter uppercase italic">
        Dash <span className="text-cyan-400">AI</span>
      </span>
    </motion.div>
  );
};

export default AnimatedLogo;
