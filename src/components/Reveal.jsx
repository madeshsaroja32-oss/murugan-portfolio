
import React from 'react';
import { motion } from 'framer-motion';

export default function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: false,
        amount: 0.3,
      }}
      variants={{
        hidden: {
          opacity: 0,
          y: 120,
          scale: 0.85,
          rotateX: 15,
          filter: 'blur(12px)',
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 1.4,
            delay,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
      style={{
        transformPerspective: 1000,
        transformOrigin: 'center bottom',
      }}
    >
      {children}
    </motion.div>
  );
}
