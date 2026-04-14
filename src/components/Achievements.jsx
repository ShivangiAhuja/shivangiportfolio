import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { Trophy, Award, Star, Code, BadgeCheck, ScrollText, Zap, Target } from 'lucide-react';
import { achievements } from '../data/portfolioData';

const iconMap = {
  code: Code,
  trophy: Trophy,
  certificate: ScrollText,
  badge: BadgeCheck,
  star: Star,
  award: Award,
};

// Animated counter component
const AnimatedCounter = ({ value, suffix = '', duration = 2, isInView }) => {
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    const result = Math.round(latest);
    if (suffix === '+') return `${result}+`;
    if (value.includes('~')) return `~${result}`;
    return result.toString();
  });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, numericValue, {
        duration,
        ease: "easeOut",
        onUpdate: (latest) => {
          const result = Math.round(latest);
          if (suffix === '+' || value.includes('+')) {
            setDisplayValue(`${result}+`);
          } else if (value.includes('~')) {
            setDisplayValue(`~${result}`);
          } else {
            setDisplayValue(result.toString());
          }
        }
      });
      return controls.stop;
    }
  }, [isInView, numericValue, duration, count, value, suffix]);

  return <span>{displayValue}</span>;
};

const StatCard = ({ label, value, color, icon: Icon, delay, isInView }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.9 }}
    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
    transition={{ delay, duration: 0.5, type: "spring" }}
    className="relative group"
  >
    <motion.div
      className={`glass rounded-2xl p-6 text-center border border-white/10 h-full`}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      {/* Icon */}
      <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}>
        <Icon className="w-6 h-6 text-white" />
      </div>

      {/* Value */}
      <motion.span
        className={`block text-4xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent mb-1`}
      >
        <AnimatedCounter value={value} isInView={isInView} />
      </motion.span>

      {/* Label */}
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>

      {/* Hover glow */}
      <motion.div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-10 transition-opacity -z-10`}
      />
    </motion.div>
  </motion.div>
);

const AchievementCard = ({ achievement, index, isInView }) => {
  const Icon = iconMap[achievement.icon] || Star;

  const colorClasses = {
    lavender: {
      bg: 'from-lavender-400 to-lavender-600',
      light: 'bg-lavender-100 dark:bg-lavender-900/30',
      text: 'text-lavender-600 dark:text-lavender-400',
      glow: 'hover:shadow-glow',
      border: 'border-lavender-500/20',
    },
    mint: {
      bg: 'from-mint-400 to-mint-600',
      light: 'bg-mint-100 dark:bg-mint-900/30',
      text: 'text-mint-600 dark:text-mint-400',
      glow: 'hover:shadow-glow-mint',
      border: 'border-mint-500/20',
    },
    peach: {
      bg: 'from-peach-400 to-peach-600',
      light: 'bg-peach-100 dark:bg-peach-900/30',
      text: 'text-peach-600 dark:text-peach-400',
      glow: 'hover:shadow-glow-peach',
      border: 'border-peach-500/20',
    },
    babyblue: {
      bg: 'from-babyblue-400 to-babyblue-600',
      light: 'bg-babyblue-100 dark:bg-babyblue-900/30',
      text: 'text-babyblue-600 dark:text-babyblue-400',
      glow: 'hover:shadow-glow-blue',
      border: 'border-babyblue-500/20',
    },
  };

  const colors = colorClasses[achievement.color] || colorClasses.lavender;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
      className="group"
    >
      <motion.div
        className={`relative glass rounded-2xl p-5 h-full border ${colors.border} ${colors.glow} transition-shadow`}
        whileHover={{ scale: 1.02, y: -3 }}
      >
        {/* Top gradient line */}
        <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${colors.bg} rounded-t-2xl`} />

        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
            <Icon className="w-5 h-5 text-white" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1 truncate">
              {achievement.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {achievement.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const mainStats = [
    { label: "Problems Solved", value: "250+", color: "from-lavender-500 to-purple-600", icon: Code },
    { label: "LeetCode Rating", value: "~1492", color: "from-babyblue-500 to-cyan-600", icon: Target },
    { label: "National Rank", value: "43", color: "from-peach-500 to-orange-600", icon: Trophy },
    { label: "Teams Competed", value: "600+", color: "from-mint-500 to-emerald-600", icon: Zap },
  ];

  return (
    <section
      id="achievements"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-peach-200/20 dark:bg-peach-800/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-lavender-200/20 dark:bg-lavender-800/10 rounded-full filter blur-3xl" />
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
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-peach-100 dark:bg-peach-900/30 text-peach-600 dark:text-peach-400 mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <Trophy className="w-4 h-4" />
            Achievements
          </motion.span>
          <h2 className="section-title">
            Numbers That{' '}
            <span className="gradient-text-alt">Speak</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Measurable milestones from competitive programming and hackathons
          </p>
        </motion.div>

        {/* Main Stats Grid with Animated Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {mainStats.map((stat, index) => (
            <StatCard
              key={stat.label}
              {...stat}
              delay={0.2 + index * 0.1}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Featured Highlight - SIH */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <div className="glass rounded-3xl p-6 md:p-8 relative overflow-hidden border border-peach-500/20">
            <div className="absolute inset-0 bg-gradient-to-r from-peach-500/5 via-transparent to-lavender-500/5" />

            <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Badge */}
              <motion.div
                className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 via-orange-500 to-peach-500 flex items-center justify-center flex-shrink-0"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(251, 146, 60, 0.3)",
                    "0 0 40px rgba(251, 146, 60, 0.5)",
                    "0 0 20px rgba(251, 146, 60, 0.3)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Trophy className="w-12 h-12 text-white" />
              </motion.div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  Smart India Hackathon 2024
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Led a team of 6 developers to national recognition, competing against 600+ teams from across India
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-peach-100 dark:bg-peach-900/30 text-peach-600 dark:text-peach-400">
                    🏆 Rank #43 Nationwide
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-lavender-100 dark:bg-lavender-900/30 text-lavender-600 dark:text-lavender-400">
                    👥 Team Lead
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-mint-100 dark:bg-mint-900/30 text-mint-600 dark:text-mint-400">
                    ⭐ Top 7%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 text-center">
            Certifications & Recognition
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.slice(2).map((achievement, index) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <motion.a
            href="https://leetcode.com/shivangiahuja"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-lavender-500/20 text-sm font-medium text-lavender-600 dark:text-lavender-400 hover:border-lavender-500 transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <Code className="w-4 h-4" />
            View LeetCode Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
