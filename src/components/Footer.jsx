import { motion } from 'framer-motion';
import { Heart, ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo, navLinks } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-cream-100/50 dark:bg-[#0a0a12]">
      {/* Top decorative border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lavender-400/50 to-transparent" />

      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-lavender-200/20 dark:bg-lavender-800/5 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-babyblue-200/20 dark:bg-babyblue-800/5 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand section */}
          <div>
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-block mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-3xl font-display font-bold gradient-text">
                SA
              </span>
            </motion.a>
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-xs">
              Building intelligent systems with code & creativity. Always learning, always growing.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaGithub, href: personalInfo.github },
                { icon: FaLinkedin, href: personalInfo.linkedin },
                { icon: Mail, href: `mailto:${personalInfo.email}` },
              ].map(({ icon: Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-lavender-500 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-600 dark:text-gray-400 hover:text-lavender-500 dark:hover:text-lavender-400 transition-colors animated-underline"
                    whileHover={{ x: 3 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <div className="space-y-3">
              <p className="text-gray-600 dark:text-gray-400">
                <span className="block text-sm text-gray-500 dark:text-gray-500">Email</span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-lavender-500 dark:hover:text-lavender-400 transition-colors"
                >
                  {personalInfo.email}
                </a>
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <span className="block text-sm text-gray-500 dark:text-gray-500">Location</span>
                {personalInfo.location}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="pt-8 border-t border-gray-200/50 dark:border-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
            Made with{' '}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            </motion.span>
            {' '}by Shivangi Ahuja © {currentYear}
          </p>

          {/* Back to top button */}
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-gray-600 dark:text-gray-400 hover:text-lavender-500 dark:hover:text-lavender-400 transition-colors"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Floating back to top button (fixed) */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-gradient-to-r from-lavender-500 to-babyblue-500 flex items-center justify-center shadow-glow z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -3 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </motion.button>
    </footer>
  );
};

export default Footer;
