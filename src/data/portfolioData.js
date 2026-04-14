export const personalInfo = {
  name: "Shivangi Ahuja",
  role: "AI/ML Enthusiast | Full-Stack Developer | Problem Solver",
  tagline: "Building Intelligent Systems with Code & Creativity",
  email: "shivangiahuja2210@gmail.com",
  location: "India",
  github: "https://github.com/ShivangiAhuja",
  linkedin: "https://linkedin.com/in/shivangiahuja2210",
  bio: `I'm a Computer Science undergraduate passionate about building intelligent systems
  that solve real-world problems. With a strong foundation in Data Structures, Algorithms,
  and a deep curiosity for AI/ML, I love creating solutions that combine technical excellence
  with creative thinking.`
};

export const projects = [
  {
    id: 1,
    title: "Student Buddy",
    subtitle: "AI Coding Mentor",
    // Impact-driven description
    problem: "Students struggle with debugging and understanding code, spending hours stuck on simple issues.",
    solution: "Built an AI-powered Chrome Extension that provides instant, contextual coding assistance using LLM APIs.",
    impact: [
      "Reduced debugging time by ~40%",
      "Supports 14+ programming languages",
      "Real-time LLM-powered feedback"
    ],
    description: "An intelligent Chrome Extension that serves as a personalized AI coding mentor, leveraging LLM APIs to provide real-time coding assistance, explanations, and learning recommendations.",
    longDescription: `Student Buddy transforms the learning experience by providing contextual coding help directly in the browser.
    Features include code explanation, bug detection, learning path suggestions, and integration with popular coding platforms.`,
    caseStudy: {
      architecture: "Chrome Extension → Content Script → Background Worker → LLM API → Response Formatting",
      features: [
        "Context-aware code analysis",
        "Multi-language support (14+ languages)",
        "Inline code suggestions",
        "Learning path recommendations",
        "Integration with coding platforms"
      ],
      challenges: [
        { problem: "Maintaining context across browser tabs", solution: "Implemented session-based context storage with intelligent pruning" },
        { problem: "API rate limiting", solution: "Built request queuing system with smart caching" },
        { problem: "Response formatting for readability", solution: "Custom markdown renderer with syntax highlighting" }
      ],
      techDecisions: [
        "Chose Manifest V3 for better performance and security",
        "Used streaming responses for real-time feedback",
        "Implemented local caching to reduce API calls"
      ]
    },
    image: "/projects/student-buddy.png",
    tags: ["Chrome Extension", "LLM APIs", "JavaScript", "AI/ML", "Manifest V3"],
    github: "https://github.com/shivangiahuja/student-buddy",
    demo: "https://student-buddy-demo.vercel.app",
    featured: true,
    color: "lavender"
  },
  {
    id: 2,
    title: "Financial Document Extractor",
    subtitle: "NLP-Powered Information Extraction",
    problem: "Manual extraction of financial data from documents is time-consuming and error-prone.",
    solution: "Developed an NLP pipeline using Transformers to automatically extract and structure financial information.",
    impact: [
      "95% extraction accuracy",
      "Processes 100+ document formats",
      "10x faster than manual extraction"
    ],
    description: "An advanced system using NLP and Transformers to automatically extract key financial information from documents, enabling efficient data processing and analysis.",
    longDescription: `Built with state-of-the-art NLP models, this system processes financial documents to extract
    entities, relationships, and key metrics. It supports multiple document formats and provides structured output for downstream analysis.`,
    caseStudy: {
      architecture: "Document Input → OCR → Text Processing → NER Model → Relationship Extraction → Structured Output",
      features: [
        "Named Entity Recognition for financial entities",
        "Relationship extraction between entities",
        "Multi-format document support (PDF, images, scans)",
        "Structured JSON/CSV output",
        "Confidence scoring for extractions"
      ],
      challenges: [
        { problem: "Handling varied document layouts", solution: "Built adaptive preprocessing pipeline with layout detection" },
        { problem: "Domain-specific entity recognition", solution: "Fine-tuned BERT model on financial corpus" },
        { problem: "Maintaining extraction accuracy", solution: "Implemented confidence thresholds with human-in-loop validation" }
      ],
      techDecisions: [
        "Used spaCy for efficient NLP pipeline",
        "Chose PyTorch for model flexibility",
        "Implemented ensemble approach for higher accuracy"
      ]
    },
    image: "/projects/fin-extractor.png",
    tags: ["Python", "NLP", "Transformers", "PyTorch", "spaCy", "BERT"],
    github: "https://github.com/shivangiahuja/fin-doc-extractor",
    demo: null,
    featured: true,
    color: "mint"
  },
  {
    id: 3,
    title: "CineMatch",
    subtitle: "Movie Recommendation Platform",
    problem: "Users spend too much time searching for movies that match their taste.",
    solution: "Built a recommendation engine with collaborative filtering and beautiful UI for movie discovery.",
    impact: [
      "85% user satisfaction rate",
      "500+ movie database",
      "Personalized recommendations"
    ],
    description: "A React-based web application that provides personalized movie recommendations based on user preferences, viewing history, and collaborative filtering algorithms.",
    longDescription: `CineMatch combines a beautiful UI with intelligent recommendation algorithms.
    Features include personalized recommendations, watchlist management, social features, and integration with movie databases.`,
    caseStudy: {
      architecture: "React Frontend → Node.js API → MongoDB → Recommendation Engine → TMDB Integration",
      features: [
        "Personalized movie recommendations",
        "Watchlist and favorites management",
        "Rating and review system",
        "Social sharing features",
        "Advanced search and filters"
      ],
      challenges: [
        { problem: "Cold start problem for new users", solution: "Implemented preference questionnaire and popular items fallback" },
        { problem: "Real-time updates", solution: "Used WebSocket for live notifications" },
        { problem: "Scalable recommendation engine", solution: "Built caching layer with Redis" }
      ],
      techDecisions: [
        "Chose React for component reusability",
        "Used collaborative filtering for recommendations",
        "Implemented infinite scroll for better UX"
      ]
    },
    image: "/projects/cinematch.png",
    tags: ["React", "Node.js", "MongoDB", "REST API", "Tailwind CSS", "Redis"],
    github: "https://github.com/shivangiahuja/cinematch",
    demo: "https://cinematch-demo.vercel.app",
    featured: true,
    color: "peach"
  }
];

// What I'm Currently Building
export const currentlyBuilding = [
  {
    id: 1,
    title: "Note2Motion",
    subtitle: "AI-Powered Educational Video Generator",
    description: "Converting notes into animated educational videos using Generative AI",
    details: [
      "Multi-agent pipeline (concept → scene → narration → visuals)",
      "Automatic scene generation with AI",
      "Voice synthesis for narration",
      "Animated visual content creation"
    ],
    progress: 60,
    tags: ["GenAI", "Multi-Agent", "Python", "Video Generation"],
    color: "lavender"
  },
  {
    id: 2,
    title: "LLM Agents & Automation",
    subtitle: "Autonomous Workflow Systems",
    description: "Exploring autonomous workflows using LangChain and CrewAI",
    details: [
      "Autonomous task execution",
      "Multi-agent collaboration",
      "Tool integration and chaining",
      "Workflow orchestration"
    ],
    progress: 40,
    tags: ["LangChain", "CrewAI", "Python", "Automation"],
    color: "mint"
  }
];

export const skills = {
  frontend: [
    { name: "React.js", level: 90, icon: "react", usedIn: ["CineMatch", "Student Buddy"] },
    { name: "Next.js", level: 85, icon: "nextjs", usedIn: ["Portfolio"] },
    { name: "TypeScript", level: 80, icon: "typescript", usedIn: ["CineMatch"] },
    { name: "Tailwind CSS", level: 95, icon: "tailwind", usedIn: ["CineMatch", "Portfolio"] },
    { name: "Framer Motion", level: 85, icon: "framer", usedIn: ["Portfolio"] }
  ],
  backend: [
    { name: "Node.js", level: 85, icon: "nodejs", usedIn: ["CineMatch", "Student Buddy"] },
    { name: "Python", level: 90, icon: "python", usedIn: ["Financial Extractor", "Note2Motion"] },
    { name: "Express.js", level: 80, icon: "express", usedIn: ["CineMatch"] },
    { name: "MongoDB", level: 85, icon: "mongodb", usedIn: ["CineMatch"] },
    { name: "PostgreSQL", level: 75, icon: "postgresql", usedIn: ["Financial Extractor"] }
  ],
  aiml: [
    { name: "TensorFlow", level: 80, icon: "tensorflow", usedIn: ["Financial Extractor"] },
    { name: "PyTorch", level: 75, icon: "pytorch", usedIn: ["Financial Extractor"] },
    { name: "Scikit-learn", level: 85, icon: "sklearn", usedIn: ["CineMatch"] },
    { name: "NLP", level: 80, icon: "nlp", usedIn: ["Financial Extractor", "Student Buddy"] },
    { name: "LLM APIs", level: 85, icon: "openai", usedIn: ["Student Buddy", "Note2Motion"] }
  ],
  tools: [
    { name: "Git", level: 90, icon: "git", usedIn: ["All Projects"] },
    { name: "Docker", level: 70, icon: "docker", usedIn: ["Financial Extractor"] },
    { name: "AWS", level: 65, icon: "aws", usedIn: ["CineMatch"] },
    { name: "VS Code", level: 95, icon: "vscode", usedIn: ["All Projects"] },
    { name: "Figma", level: 75, icon: "figma", usedIn: ["CineMatch", "Portfolio"] }
  ]
};

export const achievements = [
  {
    id: 1,
    title: "Competitive Programming",
    description: "Consistent problem-solving excellence on LeetCode",
    icon: "code",
    color: "lavender",
    stats: {
      problems: "250+",
      rating: "~1492",
      label1: "Problems Solved",
      label2: "Contest Rating"
    },
    animated: true
  },
  {
    id: 2,
    title: "Smart India Hackathon",
    description: "National-level recognition for innovative solution",
    icon: "trophy",
    color: "peach",
    stats: {
      rank: "43",
      teams: "600+",
      label1: "National Rank",
      label2: "Competing Teams"
    },
    animated: true
  },
  {
    id: 3,
    title: "Google GenAI Certified",
    description: "Mastered Generative AI fundamentals and applications",
    icon: "certificate",
    color: "mint"
  },
  {
    id: 4,
    title: "Deloitte Certified",
    description: "Professional certification in technology and analytics",
    icon: "badge",
    color: "babyblue"
  },
  {
    id: 5,
    title: "DSA Mastery",
    description: "Advanced Data Structures and Algorithms proficiency",
    icon: "star",
    color: "lavender"
  }
];

export const experience = [
  {
    id: 1,
    title: "Team Lead",
    organization: "Smart India Hackathon 2024",
    period: "2024",
    icon: "users",
    description: "Led a cross-functional team to national recognition",
    highlights: [
      "Led team of 6 developers to build innovative solution",
      "Achieved top 7% ranking (43/600+ teams)",
      "Presented technical solution to industry experts",
      "Managed project timeline and deliverables"
    ]
  },
  {
    id: 2,
    title: "Technical Presenter",
    organization: "University Tech Events",
    period: "2023-2024",
    icon: "presentation",
    description: "Showcased AI/ML projects to diverse audiences",
    highlights: [
      "Presented AI-powered solutions to 200+ attendees",
      "Received recognition from faculty panel",
      "Mentored 10+ junior students on project development",
      "Conducted technical workshops on ML basics"
    ]
  }
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Building", href: "#building" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" }
];

// Chatbot predefined responses
export const chatbotResponses = {
  "student buddy": "Student Buddy is an AI-powered Chrome Extension I built to help students debug and understand code faster. It uses LLM APIs to provide real-time, contextual coding assistance. Key features include support for 14+ programming languages, instant bug detection, and personalized learning recommendations. It's reduced debugging time by approximately 40% for its users!",
  "skills": "I'm proficient in both frontend and backend development, with a strong focus on AI/ML. My core skills include React.js, Python, Node.js, and various ML frameworks like TensorFlow and PyTorch. I'm particularly experienced with LLM APIs and NLP applications. Check out my Skills section for a detailed breakdown!",
  "experience": "I've led a team at Smart India Hackathon 2024, where we ranked 43rd out of 600+ teams. I've also presented technical projects at university events and mentored junior students. I'm passionate about building products that make a real impact!",
  "projects": "I've built several impactful projects: Student Buddy (AI coding mentor), a Financial Document Extractor using NLP, and CineMatch (movie recommendation platform). Each project solves a real problem and demonstrates my full-stack and AI/ML capabilities.",
  "contact": "You can reach me at shivangiahuja2210@gmail.com or connect with me on LinkedIn. I'm always open to discussing new opportunities, collaborations, or just having a tech conversation!",
  "currently building": "I'm currently working on Note2Motion - a GenAI-powered system that converts notes into animated educational videos using a multi-agent pipeline. I'm also exploring LLM Agents and autonomous workflows using LangChain and CrewAI.",
  "default": "Thanks for your message! Feel free to ask about my projects, skills, experience, or anything else. You can also use the navigation to explore different sections of my portfolio."
};
