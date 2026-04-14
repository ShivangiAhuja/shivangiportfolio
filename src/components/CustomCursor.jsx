import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isMagnetic, setIsMagnetic] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Smooth spring animations
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Slower spring for outer ring (trailing effect)
  const ringSpringConfig = { damping: 20, stiffness: 150, mass: 1 };
  const ringXSpring = useSpring(cursorX, ringSpringConfig);
  const ringYSpring = useSpring(cursorY, ringSpringConfig);

  // Trail positions
  const trailRefs = useRef([]);
  const [trailPositions, setTrailPositions] = useState([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ]);

  useEffect(() => {
    let animationFrame;
    const trail = [...trailPositions];

    const updateTrail = () => {
      const currentX = cursorX.get();
      const currentY = cursorY.get();

      trail[0] = {
        x: trail[0].x + (currentX - trail[0].x) * 0.3,
        y: trail[0].y + (currentY - trail[0].y) * 0.3,
      };

      for (let i = 1; i < trail.length; i++) {
        trail[i] = {
          x: trail[i].x + (trail[i - 1].x - trail[i].x) * 0.3,
          y: trail[i].y + (trail[i - 1].y - trail[i].y) * 0.3,
        };
      }

      setTrailPositions([...trail]);
      animationFrame = requestAnimationFrame(updateTrail);
    };

    animationFrame = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animationFrame);
  }, [cursorX, cursorY]);

  const handleMouseMove = useCallback((e) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    setIsVisible(true);
  }, [cursorX, cursorY]);

  useEffect(() => {
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Magnetic effect for cards and buttons
    const applyMagneticEffect = (element, e) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      const magnetStrength = 0.3;
      element.style.transform = `translate(${distanceX * magnetStrength}px, ${distanceY * magnetStrength}px)`;
    };

    const resetMagneticEffect = (element) => {
      element.style.transform = '';
    };

    const setupHoverables = () => {
      const hoverTargets = document.querySelectorAll('a, button, [data-cursor-hover], .card-hover, .glass, .neu');
      const magneticTargets = document.querySelectorAll('[data-magnetic], .btn-primary, .btn-secondary');

      hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => {
          setIsHovering(true);
          const text = el.getAttribute('data-cursor-text');
          if (text) setCursorText(text);
        });
        el.addEventListener('mouseleave', () => {
          setIsHovering(false);
          setCursorText('');
        });
      });

      magneticTargets.forEach(el => {
        el.addEventListener('mouseenter', () => setIsMagnetic(true));
        el.addEventListener('mousemove', (e) => applyMagneticEffect(el, e));
        el.addEventListener('mouseleave', () => {
          setIsMagnetic(false);
          resetMagneticEffect(el);
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    setupHoverables();

    const observer = new MutationObserver(setupHoverables);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      observer.disconnect();
    };
  }, [handleMouseMove]);

  // Don't show on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Trail dots */}
      {trailPositions.map((pos, index) => (
        <motion.div
          key={index}
          className="fixed top-0 left-0 rounded-full pointer-events-none"
          style={{
            width: 6 - index * 1.5,
            height: 6 - index * 1.5,
            x: pos.x - (6 - index * 1.5) / 2,
            y: pos.y - (6 - index * 1.5) / 2,
            background: `rgba(255, 110, 199, ${0.4 - index * 0.1})`,
            zIndex: 9996 - index,
          }}
        />
      ))}

      {/* Main cursor dot - Soft pink */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none"
        style={{
          width: 10,
          height: 10,
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: '#ff6ec7',
          boxShadow: isHovering
            ? '0 0 20px #ff6ec7, 0 0 40px rgba(255, 110, 199, 0.5)'
            : '0 0 10px rgba(255, 110, 199, 0.5)',
          zIndex: 9999,
        }}
        animate={{
          scale: isClicking ? 0.7 : isHovering ? 0.8 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer glowing ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none border-2"
        style={{
          width: isHovering ? 60 : 40,
          height: isHovering ? 60 : 40,
          x: ringXSpring,
          y: ringYSpring,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: isHovering ? '#ff6ec7' : 'rgba(255, 110, 199, 0.5)',
          backgroundColor: isHovering ? 'rgba(255, 110, 199, 0.1)' : 'transparent',
          zIndex: 9998,
        }}
        animate={{
          scale: isClicking ? 0.85 : isMagnetic ? 1.2 : 1,
          opacity: isVisible ? (isHovering ? 0.8 : 0.5) : 0,
        }}
        transition={{
          duration: 0.2,
          scale: { type: "spring", stiffness: 300, damping: 20 },
        }}
      />

      {/* Glow effect */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none"
        style={{
          width: 80,
          height: 80,
          x: ringXSpring,
          y: ringYSpring,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(255, 110, 199, 0.15) 0%, transparent 70%)',
          zIndex: 9997,
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isVisible ? (isHovering ? 1 : 0.3) : 0,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Cursor text (for special elements) */}
      {cursorText && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none flex items-center justify-center"
          style={{
            x: ringXSpring,
            y: ringYSpring,
            translateX: '-50%',
            translateY: '-50%',
            zIndex: 10000,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <span className="text-xs font-medium text-white bg-pink-500/80 px-2 py-1 rounded-full whitespace-nowrap">
            {cursorText}
          </span>
        </motion.div>
      )}

      {/* Global style to hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }

        a, button, [role="button"], input, textarea, select {
          cursor: none !important;
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
