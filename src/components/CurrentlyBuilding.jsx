import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket, Sparkles, ArrowRight, Cpu, Bot } from 'lucide-react';
import { currentlyBuilding } from '../data/portfolioData';

const BuildingCard = ({ project, index, isInView }) => {
  const colorClasses = {
    lavender: {
      gradient: 'from-lavender-500/20 to-purple-600/20',
      border: 'border-lavender-500/30',
      glow: 'shadow-glow',
      bar: 'from-lavender-500 to-purple-500',
      icon: 'bg-lavender-500',
    },
    mint: {
      gradient: 'from-mint-500/20 to-emerald-600/20',
      border: 'border-mint-500/30',
      glow: 'shadow-glow-mint',
      bar: 'from-mint-500 to-emerald-500',
      icon: 'bg-mint-500',
    },
  };

  const colors = colorClasses[project.color] || colorClasses.lavender;
  const icons = [Cpu, Bot];
  const Icon = icons[index] || Rocket;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group"
    >
      <motion.div
        className={`relative rounded-3xl overflow-hidden glass border ${colors.border} ${colors.glow} h-full`}
        whileHover={{ scale: 1.02, y: -5 }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-50`} />

        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/30"
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + i * 10}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              className={`w-14 h-14 rounded-2xl ${colors.icon} flex items-center justify-center`}
              whileHover={{ rotate: 10, scale: 1.1 }}
            >
              <Icon className="w-7 h-7 text-white" />
            </motion.div>

            {/* Status badge */}
            <motion.span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-sm border border-white/20"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              In Progress
            </motion.span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
            {project.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
            {project.description}
          </p>

          {/* Details */}
          <div className="space-y-2 mb-6">
            {project.details.map((detail, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-start gap-2 text-sm"
              >
                <Sparkles className="w-4 h-4 text-lavender-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-400">{detail}</span>
              </motion.div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Progress</span>
              <span className="text-xs font-bold text-gray-800 dark:text-white">{project.progress}%</span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${colors.bar} rounded-full relative`}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${project.progress}%` } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/30"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hover effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-lavender-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        />
      </motion.div>
    </motion.div>
  );
};

const CurrentlyBuilding = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="building"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-lavender-200/20 dark:bg-lavender-800/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-mint-200/20 dark:bg-mint-800/10 rounded-full filter blur-3xl" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-[0.02]">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid-building" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-building)" />
          </svg>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-lavender-500/20 to-pink-500/20 text-lavender-600 dark:text-lavender-400 mb-4 border border-lavender-500/20"
            animate={{
              boxShadow: [
                "0 0 20px rgba(139, 92, 246, 0.2)",
                "0 0 40px rgba(139, 92, 246, 0.4)",
                "0 0 20px rgba(139, 92, 246, 0.2)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Rocket className="w-4 h-4" />
            Currently Building
          </motion.span>
          <h2 className="section-title">
            What I'm{' '}
            <span className="gradient-text">Working On</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Exciting projects in development that push the boundaries of AI and automation
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {currentlyBuilding.map((project, index) => (
            <BuildingCard
              key={project.id}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-lavender-500/30 text-sm font-medium text-lavender-600 dark:text-lavender-400 hover:border-lavender-500 transition-colors"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            Interested in collaborating?
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CurrentlyBuilding;
