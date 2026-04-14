import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Brain, Server, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building scalable web applications with modern technologies",
      color: "lavender"
    },
    {
      icon: Brain,
      title: "AI/ML Integration",
      description: "Creating intelligent systems with machine learning",
      color: "mint"
    },
    {
      icon: Server,
      title: "Backend Architecture",
      description: "Designing robust server-side solutions",
      color: "babyblue"
    },
    {
      icon: Sparkles,
      title: "Problem Solving",
      description: "Tackling complex challenges with DSA expertise",
      color: "peach"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const getColorClasses = (color) => {
    const colors = {
      lavender: 'from-lavender-400 to-lavender-600 shadow-glow',
      mint: 'from-mint-400 to-mint-600 shadow-glow-mint',
      babyblue: 'from-babyblue-400 to-babyblue-600 shadow-glow-blue',
      peach: 'from-peach-400 to-peach-600 shadow-glow-peach',
    };
    return colors[color] || colors.lavender;
  };

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-72 h-72 border border-lavender-200/30 dark:border-lavender-800/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-96 h-96 border border-mint-200/30 dark:border-mint-800/20 rounded-full"
        />
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-lavender-100 dark:bg-lavender-900/30 text-lavender-600 dark:text-lavender-400 mb-4">
              About Me
            </span>
            <h2 className="section-title">
              Turning Ideas into{' '}
              <span className="gradient-text">Reality</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A passionate developer on a journey to create impactful technology
            </p>
          </motion.div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Story */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="glass rounded-3xl p-8">
                <h3 className="text-2xl font-display font-bold mb-4 text-gray-800 dark:text-gray-100">
                  My Journey
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {personalInfo.bio}
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  From solving algorithmic puzzles to building end-to-end applications,
                  I thrive on challenges that push the boundaries of what's possible.
                  My goal is to bridge the gap between cutting-edge AI research and
                  practical, user-friendly applications.
                </p>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { number: "250+", label: "Problems Solved" },
                  { number: "10+", label: "Projects Built" },
                  { number: "3+", label: "Certifications" }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="neu p-4 text-center"
                    whileHover={{ scale: 1.05, y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <span className="block text-2xl md:text-3xl font-bold gradient-text">
                      {stat.number}
                    </span>
                    <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right side - Highlight cards */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  className="group"
                  custom={index}
                >
                  <motion.div
                    className="glass rounded-2xl p-6 h-full relative overflow-hidden card-hover"
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Gradient glow on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${getColorClasses(item.color)} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getColorClasses(item.color)} flex items-center justify-center mb-4`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>

                    {/* Decorative corner */}
                    <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-gradient-to-br from-transparent to-lavender-100/50 dark:to-lavender-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Interests/Technologies strip */}
          <motion.div
            variants={itemVariants}
            className="mt-16"
          >
            <div className="relative overflow-hidden py-4">
              <motion.div
                className="flex gap-6"
                animate={{ x: [0, -1000] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {[
                  "React", "Python", "TensorFlow", "Node.js", "MongoDB",
                  "TypeScript", "PyTorch", "Next.js", "PostgreSQL", "Docker",
                  "React", "Python", "TensorFlow", "Node.js", "MongoDB",
                  "TypeScript", "PyTorch", "Next.js", "PostgreSQL", "Docker"
                ].map((tech, index) => (
                  <span
                    key={`${tech}-${index}`}
                    className="flex-shrink-0 px-6 py-2 rounded-full glass text-sm font-medium text-gray-600 dark:text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>

              {/* Gradient overlays */}
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-cream-50 dark:from-[#0f0f1a] to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-cream-50 dark:from-[#0f0f1a] to-transparent z-10" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
