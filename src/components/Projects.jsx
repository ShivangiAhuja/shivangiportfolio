import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ChevronRight, Zap, Target, TrendingUp, Code, Layers, Lightbulb } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

const ProjectCard = ({ project, index, onClick }) => {
  const colorClasses = {
    lavender: 'from-lavender-400/20 to-lavender-600/30 border-lavender-300/30',
    mint: 'from-mint-400/20 to-mint-600/30 border-mint-300/30',
    peach: 'from-peach-400/20 to-peach-600/30 border-peach-300/30',
    babyblue: 'from-babyblue-400/20 to-babyblue-600/30 border-babyblue-300/30',
  };

  const solidColors = {
    lavender: 'bg-lavender-500',
    mint: 'bg-mint-500',
    peach: 'bg-peach-500',
    babyblue: 'bg-babyblue-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group cursor-pointer h-full"
      onClick={() => onClick(project)}
    >
      <motion.div
        className={`relative rounded-3xl overflow-hidden glass border ${colorClasses[project.color]} h-full flex flex-col`}
        whileHover={{ scale: 1.02, y: -8 }}
        transition={{ duration: 0.3 }}
      >
        {/* Project Header */}
        <div className={`h-44 bg-gradient-to-br ${colorClasses[project.color]} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="text-7xl font-display font-bold text-white/10"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              {project.title.charAt(0)}
            </motion.div>
          </div>

          {/* Floating decorations */}
          <motion.div
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm"
            animate={{ y: [0, -8, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          {/* Featured badge */}
          {project.featured && (
            <div className="absolute top-4 left-4">
              <motion.span
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-sm text-white border border-white/20"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Zap className="w-3 h-3" />
                Featured
              </motion.span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                {project.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {project.subtitle}
              </p>
            </div>
            <motion.div
              className="p-2 rounded-full bg-lavender-100 dark:bg-lavender-900/30 opacity-0 group-hover:opacity-100 transition-all"
              whileHover={{ scale: 1.1, rotate: 45 }}
            >
              <ChevronRight className="w-4 h-4 text-lavender-600 dark:text-lavender-400" />
            </motion.div>
          </div>

          {/* Problem Statement */}
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
            {project.problem}
          </p>

          {/* Impact Metrics */}
          {project.impact && (
            <div className="mb-4 space-y-2">
              {project.impact.slice(0, 2).map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-2 text-xs"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${solidColors[project.color]}`} />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          )}

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-4 mt-auto">
            {project.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="tech-tag text-xs">
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="tech-tag text-xs opacity-60">+{project.tags.length - 3}</span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="flex gap-3">
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-lavender-500 dark:hover:text-lavender-400 transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <FaGithub className="w-4 h-4" />
                  Code
                </motion.a>
              )}
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-lavender-500 dark:hover:text-lavender-400 transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </motion.a>
              )}
            </div>
            <motion.span
              className="text-xs font-medium text-lavender-600 dark:text-lavender-400 opacity-0 group-hover:opacity-100 transition-opacity"
              whileHover={{ x: 3 }}
            >
              View Case Study →
            </motion.span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!project) return null;

  const colorClasses = {
    lavender: 'from-lavender-500 to-purple-600',
    mint: 'from-mint-500 to-emerald-600',
    peach: 'from-peach-500 to-orange-600',
    babyblue: 'from-babyblue-500 to-cyan-600',
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Target },
    { id: 'features', label: 'Features', icon: Layers },
    { id: 'challenges', label: 'Challenges', icon: Lightbulb },
    { id: 'tech', label: 'Tech Decisions', icon: Code },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden glass-strong rounded-3xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`h-48 bg-gradient-to-br ${colorClasses[project.color]} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="text-9xl font-display font-bold text-white/10"
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
            >
              {project.title.charAt(0)}
            </motion.span>
          </div>

          {/* Close button */}
          <motion.button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-5 h-5 text-white" />
          </motion.button>

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
            <h2 className="text-3xl font-display font-bold text-white mb-1">
              {project.title}
            </h2>
            <p className="text-white/80">{project.subtitle}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200/20 dark:border-gray-700/30 px-6 pt-4 overflow-x-auto">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-all relative ${
                activeTab === tab.id
                  ? 'text-lavender-600 dark:text-lavender-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-lavender-500 to-pink-500"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-300px)]">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Problem & Solution */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass rounded-2xl p-5 border border-red-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                        <Target className="w-4 h-4 text-red-500" />
                      </div>
                      <h4 className="font-semibold text-gray-800 dark:text-gray-100">Problem</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{project.problem}</p>
                  </div>
                  <div className="glass rounded-2xl p-5 border border-green-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                        <Lightbulb className="w-4 h-4 text-green-500" />
                      </div>
                      <h4 className="font-semibold text-gray-800 dark:text-gray-100">Solution</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{project.solution}</p>
                  </div>
                </div>

                {/* Impact */}
                <div className="glass rounded-2xl p-5 border border-lavender-500/20">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-lavender-500/20 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-lavender-500" />
                    </div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-100">Impact</h4>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {project.impact?.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="text-center p-4 rounded-xl bg-lavender-500/10"
                      >
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Architecture */}
                {project.caseStudy?.architecture && (
                  <div className="glass rounded-2xl p-5">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">Architecture</h4>
                    <div className="bg-gray-100 dark:bg-gray-800/50 rounded-xl p-4 font-mono text-sm text-gray-600 dark:text-gray-400 overflow-x-auto">
                      {project.caseStudy.architecture}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'features' && (
              <motion.div
                key="features"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                {project.caseStudy?.features?.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 p-4 glass rounded-xl"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-lavender-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-white">{i + 1}</span>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'challenges' && (
              <motion.div
                key="challenges"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                {project.caseStudy?.challenges?.map((challenge, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl p-5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-red-500">⚠️</span>
                      <h5 className="font-semibold text-gray-800 dark:text-gray-100">{challenge.problem}</h5>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{challenge.solution}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === 'tech' && (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="tech-tag"
                        whileHover={{ scale: 1.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-3">Key Decisions</h4>
                  {project.caseStudy?.techDecisions?.map((decision, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 p-4 glass rounded-xl mb-3"
                    >
                      <Code className="w-5 h-5 text-lavender-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{decision}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action buttons */}
          <div className="flex gap-4 mt-6 pt-6 border-t border-gray-200/20 dark:border-gray-700/30">
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-secondary flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaGithub className="w-5 h-5" />
                View Code
              </motion.a>
            )}
            {project.demo && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ExternalLink className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Live Demo</span>
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-lavender-200/20 dark:bg-lavender-800/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-mint-200/20 dark:bg-mint-800/10 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-mint-100 dark:bg-mint-900/30 text-mint-600 dark:text-mint-400 mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Featured Work
          </motion.span>
          <h2 className="section-title">
            Projects That{' '}
            <span className="gradient-text">Make Impact</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Each project is a case study in solving real problems with clean code and smart architecture
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={setSelectedProject}
            />
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/ShivangiAhuja"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub className="w-5 h-5" />
            Explore More Projects
          </motion.a>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
