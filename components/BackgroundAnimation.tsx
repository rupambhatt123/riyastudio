'use client';

import { motion } from 'framer-motion';

export default function BackgroundAnimation() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0B0D19]"
    >
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#FF007A]/18 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -30, 25, 0],
          y: [0, 30, -15, 0],
          scale: [1, 0.95, 1.07, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#00F0FF]/16 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, 20, -25, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-28 left-1/3 h-96 w-96 rounded-full bg-[#FF6B00]/15 blur-3xl"
      />
    </div>
  );
}