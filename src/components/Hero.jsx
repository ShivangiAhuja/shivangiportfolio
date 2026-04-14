import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Mail, ChevronDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

// Typing animation hook
const useTypingAnimation = (texts, typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timeout;
    const currentText = texts[currentIndex];

    if (isTyping) {
      if (displayText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => setIsTyping(false), pauseTime);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, deletingSpeed);
      } else {
        setCurrentIndex((prev) => (prev + 1) % texts.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

  return displayText;
};

const Hero = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const roles = ['AI/ML Engineer', 'Full-Stack Developer', 'Problem Solver'];
  const typedText = useTypingAnimation(roles, 80, 40, 2500);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Enhanced particle animation with parallax and mouse interaction
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2.5 + 0.5,
          baseX: Math.random() * canvas.width,
          baseY: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.6 + 0.2,
          depth: Math.random() * 3 + 1, // For parallax
          color: ['#b794f6', '#7dd3fc', '#86efac', '#fdba74', '#f9a8d4'][Math.floor(Math.random() * 5)],
          glowIntensity: Math.random() * 0.5 + 0.5
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      particles.forEach((particle, i) => {
        // Parallax based on mouse position
        const parallaxX = (mouseX - canvas.width / 2) * 0.01 * particle.depth;
        const parallaxY = (mouseY - canvas.height / 2) * 0.01 * particle.depth;

        // Update position with parallax
        particle.x = particle.baseX + parallaxX + Math.sin(Date.now() * 0.001 + i) * 10;
        particle.y = particle.baseY + parallaxY + Math.cos(Date.now() * 0.001 + i) * 10;

        // Update base position slowly
        particle.baseX += particle.vx;
        particle.baseY += particle.vy;

        // Wrap around edges
        if (particle.baseX < -50) particle.baseX = canvas.width + 50;
        if (particle.baseX > canvas.width + 50) particle.baseX = -50;
        if (particle.baseY < -50) particle.baseY = canvas.height + 50;
        if (particle.baseY > canvas.height + 50) particle.baseY = -50;

        // Draw particle with glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius * 3
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(0.5, particle.color + '60');
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.globalAlpha = particle.opacity * particle.glowIntensity * 0.3;
        ctx.fill();

        // Core particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();

        // Draw connections with subtle glow
        particles.forEach((particle2, j) => {
          if (i >= j) return;
          const dx = particle.x - particle2.x;
          const dy = particle.y - particle2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            const opacity = (1 - distance / 120) * 0.15;

            // Create gradient line
            const lineGradient = ctx.createLinearGradient(
              particle.x, particle.y, particle2.x, particle2.y
            );
            lineGradient.addColorStop(0, particle.color);
            lineGradient.addColorStop(1, particle2.color);

            ctx.beginPath();
            ctx.strokeStyle = lineGradient;
            ctx.globalAlpha = opacity;
            ctx.lineWidth = 1;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particle2.x, particle2.y);
            ctx.stroke();
          }
        });
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(drawParticles);
    };

    resizeCanvas();
    createParticles();
    drawParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle Canvas */}
      <motion.canvas
        ref={canvasRef}
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      />

      {/* Gradient Blobs with enhanced animations */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            x: [0, 30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-r from-lavender-400/30 to-purple-500/20 dark:from-lavender-500/15 dark:to-purple-600/10 rounded-full filter blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-l from-babyblue-400/30 to-cyan-500/20 dark:from-babyblue-500/15 dark:to-cyan-600/10 rounded-full filter blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            x: [0, 60, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-mint-300/25 to-emerald-400/15 dark:from-mint-500/10 dark:to-emerald-500/5 rounded-full filter blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 0.9, 1.1],
            y: [0, -40, 0],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-bl from-peach-300/25 to-pink-400/15 dark:from-peach-500/10 dark:to-pink-500/5 rounded-full filter blur-3xl"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity: contentOpacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Status Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.span
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-medium border border-white/10"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(139, 92, 246, 0.3)" }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            Available for opportunities
          </motion.span>
        </motion.div>

        {/* Name with animated gradient */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-4"
        >
          Hi, I'm{' '}
          <span className="relative inline-block">
            <motion.span
              className="bg-clip-text text-transparent bg-gradient-to-r from-lavender-500 via-pink-500 via-babyblue-400 to-mint-400 bg-[length:200%_auto]"
              animate={{ backgroundPosition: ["0% center", "200% center"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              {personalInfo.name.split(' ')[0]}
            </motion.span>
            <motion.span
              className="absolute -bottom-2 left-0 w-full h-1.5 bg-gradient-to-r from-lavender-500 via-pink-500 to-babyblue-400 rounded-full"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            />
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.h2
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-display text-gray-600 dark:text-gray-300 mb-4"
        >
          {personalInfo.tagline}
        </motion.h2>

        {/* Typing Animation */}
        <motion.div
          variants={itemVariants}
          className="h-10 mb-8 flex items-center justify-center"
        >
          <span className="text-lg sm:text-xl md:text-2xl font-mono text-lavender-600 dark:text-lavender-400">
            {'<'}
            <span className="text-gray-800 dark:text-gray-200">{typedText}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
              className="text-pink-500"
            >
              |
            </motion.span>
            {' />'}
          </span>
        </motion.div>

        {/* CTA Buttons with enhanced hover effects */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-lavender-500 to-babyblue-500 text-white font-semibold overflow-hidden"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pink-500 to-lavender-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                boxShadow: "0 0 40px rgba(139, 92, 246, 0.6), 0 0 80px rgba(139, 92, 246, 0.4)",
              }}
            />
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </motion.a>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative px-8 py-4 rounded-full border-2 border-lavender-400 dark:border-lavender-500 text-lavender-600 dark:text-lavender-400 font-semibold overflow-hidden"
            whileHover={{ scale: 1.05, y: -3, borderColor: "#f9a8d4" }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-lavender-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10">Contact Me</span>
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4"
        >
          {[
            { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
            { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group relative p-4 rounded-full glass border border-white/10"
              whileHover={{
                scale: 1.15,
                y: -5,
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              aria-label={label}
            >
              <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-lavender-500 dark:group-hover:text-lavender-400 transition-colors duration-300" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-lavender-500 dark:hover:text-lavender-400 transition-colors group"
        >
          <span className="text-xs font-medium tracking-wider uppercase">Scroll to explore</span>
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-current"
            />
          </motion.div>
        </motion.a>
      </motion.div>

      {/* Floating decorative elements */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: ['#b794f6', '#7dd3fc', '#86efac', '#fdba74', '#f9a8d4'][i],
            opacity: 0.4,
          }}
          animate={{
            y: [0, Math.random() * 40 - 20, 0],
            x: [0, Math.random() * 20 - 10, 0],
            scale: [1, Math.random() * 0.5 + 0.8, 1],
          }}
          transition={{
            duration: Math.random() * 3 + 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
    </section>
  );
};

export default Hero;
