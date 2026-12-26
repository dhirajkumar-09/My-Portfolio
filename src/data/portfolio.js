export const portfolioData = {
  meta: {
    name: 'Dhiraj Kumar',
    shortName: 'Dhiraj Kumar',
    role: 'Computer Science Student | Aspiring SDE | Open Source Contributor',
    resumeUrl: '/resume.pdf',
    email: 'dhirajku00021@gmail.com',
  },

  navLinks: [
    {
      id: 'launch',
      num: '01',
      label: 'Launch',
      subtitle: 'Solar Hub & Intro',
      accent: '#19BFFF',
      planetBg: 'radial-gradient(circle at 32% 30%, #A5F3FC 0%, #19BFFF 42%, #792BFF 85%, #090724 100%)',
    },
    {
      id: 'explorer',
      num: '02',
      label: 'Explorer',
      subtitle: 'Bio, Education & 150+ LeetCode',
      accent: '#7CE0FF',
      planetBg: 'radial-gradient(circle at 30% 30%, #E0F7FF 0%, #38BDF8 45%, #1D4ED8 88%, #07102E 100%)',
    },
    {
      id: 'equipment',
      num: '03',
      label: 'Equipment',
      subtitle: 'Tech Stack & Terminal CLI',
      accent: '#792BFF',
      planetBg: 'radial-gradient(circle at 30% 30%, #DDD6FE 0%, #792BFF 50%, #3B0764 90%, #09041A 100%)',
    },
    {
      id: 'missions',
      num: '04',
      label: 'Missions',
      subtitle: 'Featured Full-Stack Builds',
      accent: '#D65BFF',
      planetBg: 'radial-gradient(circle at 30% 30%, #FBCFE8 0%, #D65BFF 48%, #7E22CE 88%, #150626 100%)',
    },
    {
      id: 'community',
      num: '05',
      label: 'Community',
      subtitle: 'KWoC 2026 & Live GitHub PRs',
      accent: '#38BDF8',
      planetBg: 'radial-gradient(circle at 30% 30%, #BAE6FD 0%, #0EA5E9 48%, #312E81 88%, #060920 100%)',
    },
    {
      id: 'destinations',
      num: '06',
      label: 'Destinations',
      subtitle: 'Orbital Growth Trajectory',
      accent: '#A855F7',
      planetBg: 'radial-gradient(circle at 30% 30%, #F3E8FF 0%, #A855F7 48%, #4C1D95 90%, #0B051F 100%)',
    },
    {
      id: 'mission-control',
      num: '07',
      label: 'Mission Control',
      subtitle: 'Contact Channels & Resume',
      accent: '#6EE7B7',
      planetBg: 'radial-gradient(circle at 30% 30%, #D1FAE5 0%, #10B981 48%, #064E3B 88%, #041512 100%)',
    },
  ],

  hero: {
    salute: 'Hello, Earth!',
    greeting: "Hello, Earth! I'm Dhiraj Kumar.",
    name: 'Dhiraj Kumar.',
    roles: ['Computer Science Student', 'Aspiring SDE', 'Open Source Contributor'],
    tagline:
      'Turning ideas into full-stack web applications, sharpening algorithmic problem-solving, and shipping open-source code.',
    subtitle: 'Computer Science Student | Aspiring SDE | Open Source Contributor',
    detail:
      '2nd-year B.Tech CSE (IoT) undergraduate building fast, purposeful software — one mission at a time.',
    primaryCta: {
      label: 'Explore My Universe',
      href: '#explorer',
    },
    secondaryCta: {
      label: 'Download Resume',
      href: '/resume.pdf',
    },
    floatingSymbols: [
      { symbol: '</>', x: '6%', y: '16%', delay: 0 },
      { symbol: '{ }', x: '84%', y: '41%', delay: 0.7 },
      { symbol: '=>', x: '76%', y: '80%', delay: 1.4 },
      { symbol: '()', x: '4%', y: '60%', delay: 1.0 },
    ],
  },

  explorer: {
    title: 'The Explorer',
    bio: "I'm a 2nd-year Computer Science student who enjoys building software, solving DSA problems and contributing to open source. My mission is to become a skilled Software Development Engineer.",
    education: {
      degree: 'B.Tech CSE (IoT)',
      institution: 'Bakhtiyarpur College of Engineering',
      period: '2025–2029',
    },
    club: {
      role: 'Member of Bytes.io Coding Club',
    },
    leetcode: {
      count: '150+',
      label: 'LeetCode Problems Solved',
      url: 'https://leetcode.com/u/dhirajku0023',
    },
  },

  equipment: {
    title: 'Mission Equipment',
    categories: [
      {
        id: 'languages',
        title: 'Languages',
        accent: '#792BFF',
        items: ['C', 'Java', 'Python', 'JavaScript'],
      },
      {
        id: 'web',
        title: 'Web',
        accent: '#19BFFF',
        items: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
      },
      {
        id: 'tools',
        title: 'Tools',
        accent: '#D65BFF',
        items: ['Git', 'GitHub', 'Firebase', 'VS Code'],
      },
      {
        id: 'core',
        title: 'Core',
        accent: '#19BFFF',
        items: ['Data Structures and Algorithms'],
      },
    ],
  },

  missions: {
    title: 'Missions Completed',
    projects: [
      {
        id: 'darpan-sathi',
        title: 'Darpan Sathi',
        description:
          'Student wellness platform with AI chat, journaling and mood tracking.',
        tech: ['React', 'Tailwind', 'Node.js', 'Firebase', 'Gemini API'],
        codeUrl: 'https://github.com/dhirajkumar-09/DARPAN_Sathi',
        liveUrl: 'https://darpan-sathi.vercel.app',
        previewImage: '/previews/darpan-sathi.webp',
        previewAlt: 'Darpan Sathi live landing page screenshot',
        accent: '#792BFF',
      },
      {
        id: 'ats-fraud-detector',
        title: 'ATS Fraud Detector',
        description:
          'Finds hidden text and other manipulation in PDF resumes.',
        tech: ['Next.js', 'FastAPI'],
        codeUrl: 'https://github.com/dhirajkumar-09/ATS-FRAUD-DETECTOR',
        liveUrl: 'https://ats-fraud-detector.vercel.app',
        previewImage: '/previews/ats-fraud-detector.webp',
        previewAlt: 'ATS Fraud Detector live landing page screenshot',
        accent: '#19BFFF',
      },
      {
        id: 'taskflow',
        title: 'TaskFlow',
        description: 'Real-time collaborative Kanban board.',
        tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
        codeUrl: 'https://github.com/dhirajkumar-09/taskflow',
        liveUrl: 'https://taskflow1-olive.vercel.app',
        previewImage: '/previews/taskflow.webp',
        previewAlt: 'TaskFlow live landing page screenshot',
        accent: '#D65BFF',
      },
      {
        id: 'eventcraft-ai',
        title: 'EventCraft AI',
        description: 'AI planner for Indian celebrations.',
        tech: ['React', 'Express', 'Gemini API'],
        codeUrl: 'https://github.com/dhirajkumar-09/EventCraft_',
        liveUrl: null,
        previewImage: '/previews/eventcraft-ai.webp',
        previewAlt: 'EventCraft AI application first page screenshot',
        accent: '#19BFFF',
      },
    ],
  },

  community: {
    title: 'Community Missions',
    totalMergedPRs: 22,
    milestones: [
      {
        id: 'kwoc-start',
        title: 'Kharagpur Winter of Code 2026 contributor.',
        accent: '#792BFF',
      },
      {
        id: 'merged-prs',
        label: 'As of December 2026',
        title: '22 merged pull requests',
        breakdown: [
          { repo: 'AI-dev-assistant', count: 10 },
          { repo: 'Truxify', count: 8 },
          { repo: 'KWoC-Frontend', count: 3 },
          { repo: 'AuralisOS', count: 1 },
        ],
        accent: '#19BFFF',
      },
      {
        id: 'next-orbit',
        title: 'Next: keep contributing and take on larger issues.',
        accent: '#D65BFF',
      },
    ],
  },

  destinations: {
    title: 'Next Destinations',
    nodes: [
      { id: 'java-dsa', label: 'Java and DSA', x: 14, y: 76, accent: '#792BFF' },
      { id: 'problem-solving', label: 'Problem Solving', x: 32, y: 55, accent: '#19BFFF' },
      { id: 'web-dev', label: 'Web Development', x: 50, y: 61, accent: '#D65BFF' },
      { id: 'open-source', label: 'Open Source', x: 68, y: 35, accent: '#19BFFF' },
      { id: 'sde', label: 'Becoming an SDE', x: 84, y: 21, accent: '#D65BFF' },
    ],
  },

  missionControl: {
    title: 'Mission Control',
    quote: 'Every great mission starts with a connection.',
    email: 'dhirajku00021@gmail.com',
    resumeUrl: '/resume.pdf',
    channels: [
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/dhirajkumar-09',
        href: 'https://github.com/dhirajkumar-09',
        accent: '#792BFF',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/dhiraj-kumar-01b185350',
        href: 'https://www.linkedin.com/in/dhiraj-kumar-01b185350',
        accent: '#19BFFF',
      },
      {
        id: 'leetcode',
        label: 'LeetCode',
        handle: '150+ Solved · leetcode.com/u/dhirajku0023',
        href: 'https://leetcode.com/u/dhirajku0023',
        accent: '#D65BFF',
      },
      {
        id: 'email',
        label: 'Email',
        handle: 'dhirajku00021@gmail.com',
        href: 'mailto:dhirajku00021@gmail.com',
        accent: '#19BFFF',
      },
    ],
  },
};
