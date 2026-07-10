import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Github,
  GitBranch,
  Globe2,
  Layers3,
  Laptop,
  LayoutDashboard,
  Lightbulb,
  MessageSquareText,
  Network,
  PenTool,
  Server,
  Sparkles,
  TerminalSquare,
  Trophy,
  Workflow,
} from 'lucide-react';

export const profile = {
  name: 'Aditi Pathak',
  headline: 'Aspiring Software Engineer | Full-Stack Developer | Agentic AI Enthusiast',
  email: 'aditipathak352@gmail.com',
  phone: '+91 9575823833',
  heroDescription:
    'I enjoy building modern software and AI-powered applications that solve real-world problems. With a foundation in C++, Data Structures & Algorithms, Object-Oriented Programming, and DBMS, I continuously explore Full-Stack Development and Agentic AI while creating impactful projects and improving my problem-solving skills.',
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
];

export const aboutTimeline = [
  {
    title: 'Computer Science Foundation',
    description:
      'As a B.Tech Computer Science student, I build my core engineering base through C++, Data Structures & Algorithms, Object-Oriented Programming, DBMS, and consistent problem solving.',
    icon: Cpu,
  },
  {
    title: 'Full-Stack Product Thinking',
    description:
      'I enjoy turning ideas into usable applications with React, Node.js, authentication, databases, and clean interfaces that are easy for real users to navigate.',
    icon: Layers3,
  },
  {
    title: 'Agentic AI Exploration',
    description:
      'My current focus is building AI-powered workflows with LangChain.js, Gemini API, prompt engineering, and multi-agent patterns that can automate meaningful tasks.',
    icon: Workflow,
  },
  {
    title: 'Continuous Learning',
    description:
      'I keep improving through projects, coding profiles, and a habit of learning in public: testing ideas, debugging carefully, and refining the way I explain technical choices.',
    icon: Lightbulb,
  },
];

export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: FileCode2,
    skills: ['Python', 'C++', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: LayoutDashboard,
    skills: ['React', 'Tailwind CSS', 'Node.js', 'LangChain.js'],
  },
  {
    title: 'AI & GenAI',
    icon: BrainCircuit,
    skills: ['Agentic AI', 'Generative AI', 'Gemini API', 'Prompt Engineering', 'Multi-Agent Systems'],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MongoDB Atlas', 'MySQL'],
  },
  {
    title: 'Tools & Platforms',
    icon: TerminalSquare,
    skills: ['Git', 'GitHub', 'VS Code', 'Google Colab'],
  },
  {
    title: 'Core CS',
    icon: Code2,
    skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS'],
  },
];

export const projects = [
  {
    title: 'LinkedIn Auto-Poster',
    stack: ['LangChain.js', 'Gemini API', 'React', 'MongoDB Atlas'],
    github: 'https://github.com/aditipathak123/linkedin-auto-poster',
    description:
      'Built an Agentic AI-based LinkedIn Auto-Poster that automates developer progress sharing through a five-agent workflow. Integrated GitHub, LeetCode, Codeforces, and CodeChef activity tracking with secure authentication, scheduling, and publishing.',
    icon: Bot,
    accent: 'from-cyan-400 via-mint to-emerald-400',
  },
  {
    title: 'ShishuGuard AI',
    stack: ['React', 'MongoDB Atlas', 'CSS', 'AI Chatbot'],
    github: 'https://github.com/aditipathak123/shishuguard',
    description:
      'Developed an AI-powered baby care platform that helps parents manage feeding schedules, inventory, and instant baby care guidance through an integrated AI chatbot and secure authentication.',
    icon: MessageSquareText,
    accent: 'from-berry via-pink-400 to-amber',
  },
];

export const codingProfiles = [
  {
    label: 'GitHub',
    href: 'https://github.com/aditipathak123',
    icon: Github,
    description: 'Projects, commits, and development work',
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/aditi_pathak/',
    icon: Trophy,
    description: 'Problem solving and DSA practice',
  },
  {
    label: 'Codeforces',
    href: 'https://codeforces.com/profile/Aditi_Pathak',
    icon: Network,
    description: 'Competitive programming profile',
  },
  {
    label: 'Codolio',
    href: 'https://codolio.com/profile/aditi_pathak',
    icon: Globe2,
    description: 'Consolidated coding progress',
  },
];

export const contactLinks = [
  { label: 'GitHub', href: 'https://github.com/aditipathak123', icon: Github },
  { label: 'Email', href: 'mailto:aditipathak352@gmail.com', icon: PenTool },
  { label: 'Portfolio', href: '#home', icon: Laptop },
  { label: 'Code', href: 'https://leetcode.com/u/aditi_pathak/', icon: Sparkles },
];
