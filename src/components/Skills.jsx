import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code, Server, Brain, Wrench,
  Layers, Database, Cpu, GitBranch,
  Globe, Terminal, Palette, Cloud
} from 'lucide-react';
import { skills } from '../data/portfolioData';

const SkillBar = ({ skill, index, isInView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {skill.name}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ delay: 0.5 + index * 0.1, duration: 0.8, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-lavender-500 to-babyblue-500 rounded-full relative"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

const OrbitSkill = ({ skill, angle, radius, delay }) => {
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      className="absolute"
      style={{
        left: `calc(50% + ${x}px - 35px)`,
        top: `calc(50% + ${y}px - 35px)`,
      }}
    >
      <motion.div
        className="w-[70px] h-[70px] rounded-2xl glass flex items-center justify-center cursor-pointer group"
        whileHover={{ scale: 1.2, rotate: 10 }}
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          y: { duration: 2 + Math.random() * 2, repeat: Infinity },
        }}
      >
        <span className="text-xs font-medium text-center text-gray-600 dark:text-gray-300 px-1">
          {skill.name}
        </span>

        {/* Tooltip */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
            {skill.level}%
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const SkillCategory = ({ title, icon: Icon, skills: categorySkills, color, isInView }) => {
  const colorClasses = {
    lavender: 'from-lavender-500 to-lavender-600',
    mint: 'from-mint-500 to-mint-600',
    babyblue: 'from-babyblue-500 to-babyblue-600',
    peach: 'from-peach-500 to-peach-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="glass rounded-3xl p-6 card-hover"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          {title}
        </h3>
      </div>

      <div className="space-y-4">
        {categorySkills.map((skill, index) => (
          <SkillBar key={skill.name} skill={skill} index={index} isInView={isInView} />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState('frontend');

  const categories = [
    { key: 'frontend', title: 'Frontend', icon: Globe, color: 'lavender' },
    { key: 'backend', title: 'Backend', icon: Server, color: 'babyblue' },
    { key: 'aiml', title: 'AI/ML', icon: Brain, color: 'mint' },
    { key: 'tools', title: 'Tools', icon: Wrench, color: 'peach' },
  ];

  // Generate orbit positions for all skills
  const allSkills = [
    ...skills.frontend,
    ...skills.backend,
    ...skills.aiml,
    ...skills.tools
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-babyblue-200/20 dark:bg-babyblue-800/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-peach-200/20 dark:bg-peach-800/10 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-babyblue-100 dark:bg-babyblue-900/30 text-babyblue-600 dark:text-babyblue-400 mb-4">
            My Skills
          </span>
          <h2 className="section-title">
            Technical{' '}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A comprehensive toolkit for building modern, intelligent applications
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.key
                  ? 'bg-gradient-to-r from-lavender-500 to-babyblue-500 text-white shadow-glow'
                  : 'glass text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <cat.icon className="w-4 h-4" />
              {cat.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills grid with bars */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {categories.map((cat) => (
            <motion.div
              key={cat.key}
              initial={false}
              animate={{
                opacity: activeCategory === cat.key || activeCategory === null ? 1 : 0.4,
                scale: activeCategory === cat.key ? 1 : 0.98,
              }}
            >
              <SkillCategory
                title={cat.title}
                icon={cat.icon}
                skills={skills[cat.key]}
                color={cat.color}
                isInView={isInView}
              />
            </motion.div>
          ))}
        </div>

        {/* Orbit visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="relative h-[400px] hidden lg:block"
        >
          {/* Center element */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              className="w-24 h-24 rounded-full bg-gradient-to-br from-lavender-500 via-babyblue-500 to-mint-500 flex items-center justify-center shadow-glow-lg"
              animate={{
                rotate: 360,
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity },
              }}
            >
              <div className="w-20 h-20 rounded-full bg-cream-50 dark:bg-[#0f0f1a] flex items-center justify-center">
                <Cpu className="w-8 h-8 text-lavender-500" />
              </div>
            </motion.div>
          </div>

          {/* Orbit rings */}
          {[100, 160, 220].map((radius, ringIndex) => (
            <motion.div
              key={radius}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-dashed border-gray-300/30 dark:border-gray-700/30 rounded-full"
              style={{
                width: radius * 2,
                height: radius * 2,
              }}
              animate={{ rotate: ringIndex % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 30 + ringIndex * 10, repeat: Infinity, ease: "linear" }}
            />
          ))}

          {/* Orbiting skills */}
          {allSkills.slice(0, 12).map((skill, index) => {
            const ring = Math.floor(index / 4);
            const posInRing = index % 4;
            const radius = 100 + ring * 60;
            const angle = posInRing * 90 + ring * 30;

            return (
              <OrbitSkill
                key={skill.name}
                skill={skill}
                angle={angle}
                radius={radius}
                delay={0.6 + index * 0.1}
              />
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
