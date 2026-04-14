import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #8b5cf6, #ec4899, #38bdf8, #4ade80)',
        backgroundSize: '200% 100%',
      }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          background: 'linear-gradient(90deg, #8b5cf6, #ec4899, #38bdf8, #4ade80, #8b5cf6)',
          backgroundSize: '200% 100%',
        }}
      />

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 blur-sm"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #8b5cf6, #ec4899, #38bdf8)',
          opacity: 0.6,
        }}
      />
    </motion.div>
  );
};

export default ScrollProgress;
