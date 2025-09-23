'use client';

import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const circleVariants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const checkmarkVariants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
      delay: 0.5,
    },
  },
};

const confettiVariants = {
  hidden: {
    opacity: 0,
    scale: 0,
    y: 0,
  },
  visible: (i: number) => ({
    opacity: [1, 1, 0],
    scale: [1, 1.2, 0],
    y: [0, -10 - Math.random() * 20, -50],
    x: (i - 5) * (10 + Math.random() * 10),
    rotate: Math.random() * 360,
    transition: {
      duration: 0.8 + Math.random() * 0.5,
      ease: 'easeOut',
      delay: 0.8,
    },
  }),
};

const colors = ['#B19EEF', '#8f7be3', '#D8B4FE', '#c084fc', '#E9D5FF'];

export default function PaymentSuccessAnimation() {
  return (
    <motion.div
      className="relative flex items-center justify-center w-24 h-24"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
        className="absolute"
      >
        {/* Circle */}
        <motion.path
          d="M 50, 5
             a 45,45 0 1,1 0,90
             a 45,45 0 1,1 0,-90"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="5"
          variants={circleVariants}
        />
        {/* Checkmark */}
        <motion.path
          d="M 30 50 L 45 65 L 70 40"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={checkmarkVariants}
        />
      </motion.svg>
      {/* Confetti */}
      {Array.from({ length: 11 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-4"
          style={{
            backgroundColor: colors[i % colors.length],
            borderRadius: Math.random() > 0.5 ? '2px' : '50%',
            left: '50%',
            top: '50%',
            transformOrigin: 'center',
          }}
          variants={confettiVariants}
          custom={i}
        />
      ))}
    </motion.div>
  );
}
