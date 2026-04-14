import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { chatbotResponses } from '../data/portfolioData';

const TypingIndicator = () => (
  <div className="flex items-center gap-1 p-3">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="w-2 h-2 rounded-full bg-lavender-400"
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: i * 0.15,
        }}
      />
    ))}
  </div>
);

const ChatMessage = ({ message, isBot, isTyping }) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.3 }}
    className={`flex gap-3 ${isBot ? '' : 'flex-row-reverse'}`}
  >
    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
      isBot
        ? 'bg-gradient-to-br from-lavender-500 to-pink-500'
        : 'bg-gradient-to-br from-babyblue-500 to-mint-500'
    }`}>
      {isBot ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
    </div>
    <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
      isBot
        ? 'bg-white/10 dark:bg-white/5 border border-white/10'
        : 'bg-gradient-to-r from-lavender-500 to-pink-500 text-white'
    }`}>
      {isTyping ? (
        <TypingIndicator />
      ) : (
        <p className={`text-sm ${isBot ? 'text-gray-700 dark:text-gray-300' : 'text-white'}`}>
          {message}
        </p>
      )}
    </div>
  </motion.div>
);

const QuickReply = ({ text, onClick }) => (
  <motion.button
    onClick={() => onClick(text)}
    className="px-3 py-1.5 rounded-full text-xs font-medium bg-lavender-100 dark:bg-lavender-900/30 text-lavender-600 dark:text-lavender-400 hover:bg-lavender-200 dark:hover:bg-lavender-800/40 transition-colors"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {text}
  </motion.button>
);

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm Shivangi's AI assistant. Ask me anything about her projects, skills, or experience!", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickReplies = [
    "Tell me about Student Buddy",
    "What are your skills?",
    "Explain your experience",
    "What are you building?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findResponse = (query) => {
    const lowerQuery = query.toLowerCase();

    // Check for keyword matches
    if (lowerQuery.includes('student buddy') || lowerQuery.includes('coding mentor')) {
      return chatbotResponses['student buddy'];
    }
    if (lowerQuery.includes('skill') || lowerQuery.includes('tech') || lowerQuery.includes('stack')) {
      return chatbotResponses['skills'];
    }
    if (lowerQuery.includes('experience') || lowerQuery.includes('work') || lowerQuery.includes('hackathon')) {
      return chatbotResponses['experience'];
    }
    if (lowerQuery.includes('project') || lowerQuery.includes('built') || lowerQuery.includes('portfolio')) {
      return chatbotResponses['projects'];
    }
    if (lowerQuery.includes('contact') || lowerQuery.includes('reach') || lowerQuery.includes('email')) {
      return chatbotResponses['contact'];
    }
    if (lowerQuery.includes('building') || lowerQuery.includes('working on') || lowerQuery.includes('current')) {
      return chatbotResponses['currently building'];
    }
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
      return "Hello! Great to meet you. I'm here to help you learn more about Shivangi's work. What would you like to know?";
    }

    return chatbotResponses['default'];
  };

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    const userMessage = { id: Date.now(), text: text.trim(), isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const response = findResponse(text);
    setIsTyping(false);
    setMessages(prev => [...prev, { id: Date.now() + 1, text: response, isBot: true }]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-lavender-500 to-pink-500 flex items-center justify-center shadow-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 20px rgba(139, 92, 246, 0.4)",
            "0 0 40px rgba(139, 92, 246, 0.6)",
            "0 0 20px rgba(139, 92, 246, 0.4)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ display: isOpen ? 'none' : 'flex' }}
      >
        <MessageCircle className="w-6 h-6 text-white" />
        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white dark:border-gray-900"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] h-[550px] rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            {/* Header */}
            <div className="relative p-4 border-b border-white/10 bg-gradient-to-r from-lavender-500/20 to-pink-500/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lavender-500 to-pink-500 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">AI Assistant</h3>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">Online</span>
                    </div>
                  </div>
                </div>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div className="h-[350px] overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg.text} isBot={msg.isBot} />
              ))}
              {isTyping && <ChatMessage isBot isTyping />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply) => (
                    <QuickReply key={reply} text={reply} onClick={handleSend} />
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/5 border-t border-white/10">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/10 text-sm text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-lavender-500/50"
                />
                <motion.button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-lavender-500 to-pink-500 flex items-center justify-center disabled:opacity-50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
