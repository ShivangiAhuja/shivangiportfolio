import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Users, Award, ChevronRight } from 'lucide-react';
import { experience } from '../data/portfolioData';

const ExperienceCard = ({ exp, index, isInView }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className={`relative ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}
    >
      {/* Timeline connector for desktop */}
      <div className={`hidden md:block absolute top-8 ${index % 2 === 0 ? 'right-0' : 'left-0'} w-12 h-0.5`}>
        <div className="w-full h-full bg-gradient-to-r from-lavender-400 to-babyblue-400" />
        <motion.div
          className={`absolute top-1/2 -translate-y-1/2 ${index % 2 === 0 ? 'right-0' : 'left-0'} w-4 h-4 rounded-full bg-gradient-to-br from-lavender-500 to-babyblue-500`}
          animate={{
            scale: [1, 1.2, 1],
            boxShadow: [
              "0 0 0 0 rgba(139, 92, 246, 0.4)",
              "0 0 0 8px rgba(139, 92, 246, 0)",
              "0 0 0 0 rgba(139, 92, 246, 0)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      <motion.div
        className="glass rounded-3xl p-8 card-hover"
        whileHover={{ scale: 1.02 }}
      >
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lavender-500 to-babyblue-500 flex items-center justify-center flex-shrink-0">
            {index === 0 ? (
              <Users className="w-7 h-7 text-white" />
            ) : (
              <Briefcase className="w-7 h-7 text-white" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              {exp.title}
            </h3>
            <p className="text-lavender-600 dark:text-lavender-400 font-medium">
              {exp.organization}
            </p>
            <span className="text-sm text-gray-500 dark:text-gray-500">
              {exp.period}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
          {exp.description}
        </p>

        {/* Highlights */}
        <div className="space-y-3">
          {exp.highlights.map((highlight, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className="mt-1.5">
                <ChevronRight className="w-4 h-4 text-lavender-500" />
              </div>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {highlight}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-lavender-200/30 dark:bg-lavender-800/10 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-babyblue-200/30 dark:bg-babyblue-800/10 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-lavender-100 dark:bg-lavender-900/30 text-lavender-600 dark:text-lavender-400 mb-4">
            Experience
          </span>
          <h2 className="section-title">
            Leadership &{' '}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Key roles and responsibilities that shaped my professional growth
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central timeline line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-lavender-400 via-babyblue-400 to-mint-400" />

          {/* Experience cards */}
          <div className="space-y-8 md:space-y-12">
            {experience.map((exp, index) => (
              <div
                key={exp.id}
                className={`md:w-[calc(50%-24px)] ${
                  index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                }`}
              >
                <ExperienceCard exp={exp} index={index} isInView={isInView} />
              </div>
            ))}
          </div>

          {/* Timeline end decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="hidden md:flex absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-8 w-12 h-12 rounded-full bg-gradient-to-br from-mint-400 to-mint-600 items-center justify-center shadow-glow-mint"
          >
            <Award className="w-6 h-6 text-white" />
          </motion.div>
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-20 text-center"
        >
          <div className="glass rounded-3xl p-8 max-w-2xl mx-auto">
            <motion.div
              className="w-16 h-16 rounded-full bg-gradient-to-br from-lavender-500 to-mint-500 flex items-center justify-center mx-auto mb-4"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Users className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
              Open to New Opportunities
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Looking for exciting roles in AI/ML and full-stack development where I can contribute and grow.
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Let's Connect</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
