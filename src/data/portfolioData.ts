export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: string;
  statusTone: 'active' | 'live' | 'info';
  role: string;
  overview: string;
  problem: string;
  techStack: string[];
  features: string[];
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshotUrl?: string;
  screenshotAlt?: string;
  previewNote?: string;
  isTeamInformational?: boolean;
}

export interface ExpertiseGroup {
  index: string;
  category: string;
  note: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface AchievementItem {
  index: string;
  title: string;
  context: string;
  type: 'Recognition' | 'Presentation' | 'Participation';
  description: string;
}

export interface ExploringNode {
  id: string;
  label: string;
  shortCode: string;
  summary: string;
  connections: string[];
  position: { x: number; y: number };
}

export const PROFILE = {
  name: 'Yogesh Kanna. T',
  shortName: 'YOGESH KANNA. T',
  monogram: 'YK.T',
  headline: 'BUILDING INTELLIGENT EXPERIENCES.',
  supportingText:
    "I'm Yogesh Kanna — a Computer Science student exploring the intersection of AI, software engineering, and intelligent automation.",
  availability: '2nd-Year CSE Undergraduate · Exploring AI & Agentic Systems',
  email: 'thulasiyogi9@gmail.com',
  githubUrl: 'https://github.com/Yogeshkanna12',
  githubHandle: '@Yogeshkanna12',
};

export const ABOUT_CONTENT = {
  heading: 'Beyond the Code.',
  paragraphs: [
    "I'm a second-year Computer Science undergraduate passionate about building meaningful digital products. I enjoy turning ideas into functional applications and exploring how AI can make software more intelligent, useful, and accessible.",
    "My interests include AI/ML, Generative AI, LLMs, RAG systems, and Agentic AI. I'm continuously learning, experimenting, and building projects to strengthen my engineering skills.",
  ],
  pillars: [
    {
      code: '01',
      title: 'Computer Science Undergraduate',
      detail: 'Second-year CSE student building core software engineering foundations.',
    },
    {
      code: '02',
      title: 'Software Development',
      detail: 'Shipping clean, modular web applications with React, TypeScript, and modern tooling.',
    },
    {
      code: '03',
      title: 'AI / ML Exploration',
      detail: 'Actively studying Machine Learning, Generative AI, LLMs, RAG, and Agentic workflows.',
    },
    {
      code: '04',
      title: 'Project-Based Learning',
      detail: 'Learning by turning real problem statements into working, testable interfaces.',
    },
    {
      code: '05',
      title: 'Problem-Solving & Collaboration',
      detail: 'Collaborating in hackathons, technical expos, and team-led pitch environments.',
    },
  ],
};

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    index: '01',
    category: 'Programming',
    note: 'Core languages used for coursework, predictive modelling, and application logic.',
    items: [
      {
        name: 'Python',
        detail: 'Scripting, predictive modelling workflows, and AI/ML experimentation.',
      },
      {
        name: 'Java',
        detail: 'Object-oriented programming fundamentals and data-structure problem solving.',
      },
    ],
  },
  {
    index: '02',
    category: 'Tools & Environment',
    note: 'Daily engineering environment for version control, authoring, and agent-assisted development.',
    items: [
      {
        name: 'GitHub',
        detail: 'Repository management, commit workflows, and collaborative project hosting.',
      },
      {
        name: 'VS Code',
        detail: 'Primary code editor for TypeScript, React, Python, and debugging workflows.',
      },
      {
        name: 'Google Antigravity',
        detail: 'Agentic development workspace for rapid prototyping and iterative engineering.',
      },
    ],
  },
  {
    index: '03',
    category: 'AI & Emerging Technologies',
    note: 'Areas of interest & active learning — actively studied and explored through experiments.',
    items: [
      {
        name: 'Machine Learning',
        detail: 'Exploring supervised modelling concepts and data-driven prediction workflows.',
      },
      {
        name: 'Generative AI',
        detail: 'Experimenting with multimodal and text-generation APIs in practical web interfaces.',
      },
      {
        name: 'Large Language Models',
        detail: 'Studying prompt engineering, structured intent parsing, and multilingual responses.',
      },
      {
        name: 'Retrieval-Augmented Generation',
        detail: 'Learning how grounded retrieval pairs external knowledge with LLM reasoning.',
      },
      {
        name: 'Agentic AI',
        detail: 'Exploring tool-using systems, multi-step orchestration, and task automation.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'harshu',
    index: '01',
    title: 'HARSHU',
    subtitle: 'Multilingual Voice-First AI Digital Guide',
    status: 'Working Project · UI Sizing Refinements Ongoing',
    statusTone: 'active',
    role: 'Sole Developer & Designer',
    overview:
      'An AI-powered, voice-first digital companion designed to help first-time women internet users and everyday citizens navigate government schemes, essential services, and online tasks without technical jargon.',
    problem:
      'Conventional chatbots and government portals overwhelm non-technical users with walls of text, English-heavy navigation, and intimidating multi-page forms. HARSHU replaces links with patient, step-by-step vernacular guidance.',
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      '@google/genai (Gemini API)',
      'Web Speech API',
      'Lucide React',
      'Canvas-Confetti',
    ],
    features: [
      'Scroll-driven Glyph Portal opening gateway introducing the HARSHU identity (Help, Access, Resources, Simply, Her, Understanding).',
      'Multilingual voice and text support across 13 Indian languages (Tamil default, Hindi, English, Marathi, Gujarati, Telugu, Kannada, Malayalam, Bengali, Punjabi, Odia, Assamese, Urdu) with Unicode script and Tanglish/Hinglish detection.',
      'Hybrid AI intent engine pairing @google/genai Gemini integration with an offline rule-based fallback and Web Speech API text-to-speech.',
      'Verified official portal registry (.gov.in / .nic.in) covering schemes such as Pudhumai Penn, Kalaignar Magalir Urimai Thittam, PMKVY, NSP, and IRCTC.',
      '"Do It With Me" 4-step guided task workflow featuring a dedicated "I Don\'t Understand" instant simplification & read-aloud action, built without collecting passwords, OTPs, or Aadhaar.',
    ],
    githubUrl: 'https://github.com/Yogeshkanna12/HARSHU',
    screenshotUrl: '/projects/harshu-portal.png',
    screenshotAlt: 'Genuine screenshot of the HARSHU Glyph Portal opening interface in Tamil',
    previewNote: 'Captured directly from running the HARSHU repository — reflects active Tamil-first UI and ongoing button sizing polish.',
  },
  {
    id: 'ideavault',
    index: '02',
    title: 'IdeaVault',
    subtitle: 'Student Innovation & Team Collaboration Platform',
    status: 'Live Application',
    statusTone: 'live',
    role: 'Sole Developer & Designer',
    overview:
      'A centralized platform enabling students and innovators to submit, discover, explore, and collaborate around project concepts instead of leaving ideas scattered across isolated notes.',
    problem:
      'Student innovators often lack a structured place to validate early project ideas, organize concepts by domain, and connect with peers who want to build together.',
    techStack: [
      'React.js',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Context API',
      'Git & GitHub',
      'Lucide React',
    ],
    features: [
      'Guided Idea Submission wizard for structuring new project pitches.',
      'Explore & Trending sections highlighting popular student concepts with upvote tracking.',
      'Category filtering, command palette search (⌘K), and responsive layout across viewports.',
      'Team collaboration workflow ("Join Team" modal) for finding builders around open roles.',
      'Personalized Student Dashboard, notifications drawer, and local authentication/profile modals.',
    ],
    githubUrl: 'https://github.com/Yogeshkanna12/IdeaVault',
    liveUrl: 'https://idea-vault-rose.vercel.app',
    screenshotUrl: '/projects/ideavault-hero.png',
    screenshotAlt: 'Genuine screenshot of the live IdeaVault campus innovation platform',
    previewNote: 'Captured from the live Vercel deployment at idea-vault-rose.vercel.app.',
  },
  {
    id: 'zero-day',
    index: '03',
    title: 'Zero Day',
    subtitle: 'Team Predictive Modelling Project',
    status: 'Team Project · Academic & Pitch Showcase',
    statusTone: 'info',
    role: 'Key Contributor & Technical Presenter',
    overview:
      'A Python-based predictive modelling project developed collaboratively as part of a student engineering team and pitched across academic and entrepreneurial showcase stages.',
    problem:
      'Developed to demonstrate applied Python predictive modelling in a team environment—translating model outputs into a clear, judge-ready technical narrative for expo and pitch audiences.',
    techStack: ['Python', 'Predictive Modelling (Team Build)'],
    features: [
      'Collaborated within a multidisciplinary student team to build and validate the Python predictive modelling solution.',
      'Served as Key Contributor across project preparation and solution refinement.',
      'Led technical presentation as Technical Presenter for judges and evaluation panels.',
    ],
    highlights: [
      'Second Place — Vel Tech Mini-Project EXPO',
      'Presented at a Regional Shark Tank Event',
    ],
    isTeamInformational: true,
    previewNote:
      'Presented as an informational team project entry. Specific dataset, algorithm, and source files are omitted as the codebase is held externally by the team.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    title: 'Second Place — Vel Tech Mini-Project EXPO',
    context: 'Project: Zero Day',
    type: 'Recognition',
    description:
      'Awarded 2nd place for Zero Day, a Python-based predictive modelling team project where I served as Key Contributor and Technical Presenter.',
  },
  {
    index: '02',
    title: 'Regional Shark Tank Project Presentation',
    context: 'Project: Zero Day',
    type: 'Presentation',
    description:
      'Selected to pitch and defend the Zero Day project before judges at a regional Shark Tank event, communicating technical value and practical viability.',
  },
  {
    index: '03',
    title: 'Smart India Hackathon — Participation',
    context: 'National Innovation Hackathon',
    type: 'Participation',
    description:
      'Participated in Smart India Hackathon, collaborating under tight timelines to brainstorm, structure, and prototype solutions for real-world problem statements.',
  },
];

export const EXPLORING_NODES: ExploringNode[] = [
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    shortCode: 'AI-01',
    summary: 'Foundational reasoning, search, and decision systems powering intelligent software.',
    connections: ['ml', 'genai', 'agents'],
    position: { x: 20, y: 18 },
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    shortCode: 'ML-02',
    summary: 'Exploring supervised learning, model evaluation, and practical predictive pipelines in Python.',
    connections: ['ai', 'rag', 'genai'],
    position: { x: 18, y: 62 },
  },
  {
    id: 'genai',
    label: 'Generative AI',
    shortCode: 'GEN-03',
    summary: 'Building interfaces around multimodal synthesis and human-centered generative workflows.',
    connections: ['ai', 'ml', 'llm'],
    position: { x: 46, y: 46 },
  },
  {
    id: 'llm',
    label: 'LLM Applications',
    shortCode: 'LLM-04',
    summary: 'Designing reliable, multilingual, and structured application layers over language models.',
    connections: ['genai', 'rag', 'agents'],
    position: { x: 54, y: 16 },
  },
  {
    id: 'rag',
    label: 'RAG Architectures',
    shortCode: 'RAG-05',
    summary: 'Studying embeddings, chunking, and retrieval pipelines to ground model outputs in verified data.',
    connections: ['ml', 'llm', 'agentic'],
    position: { x: 30, y: 84 },
  },
  {
    id: 'agents',
    label: 'AI Agents',
    shortCode: 'AGT-06',
    summary: 'Learning how goal-driven agents plan steps, invoke tools, and recover from edge cases.',
    connections: ['ai', 'llm', 'agentic'],
    position: { x: 82, y: 24 },
  },
  {
    id: 'agentic',
    label: 'Agentic AI',
    shortCode: 'SYS-07',
    summary: 'Exploring multi-step autonomous architectures where reasoning and execution reinforce each other.',
    connections: ['rag', 'agents', 'automation'],
    position: { x: 82, y: 56 },
  },
  {
    id: 'automation',
    label: 'Intelligent Workflow Automation',
    shortCode: 'FLW-08',
    summary: 'Connecting AI reasoning with real developer and user workflows to eliminate repetitive friction.',
    connections: ['agentic', 'rag'],
    position: { x: 72, y: 85 },
  },
];
