// app/data.ts
// Shared portfolio content and factual knowledge used by the website and chatbot.
import notesJson from '../data/notes.json';
import blogsJson from '../data/blogs.json';

export type NoteSection = {
  heading: string;
  points: string[];
};

export type NoteItem = {
  slug: string;
  title: string;
  sections: NoteSection[];
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  paragraphs: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  technologies: string[];
  visibility: 'public' | 'confidential';
};

export const notes: NoteItem[] = notesJson as NoteItem[];
export const blogs: BlogPost[] = blogsJson as BlogPost[];

export const profileKnowledge = {
  name: 'Srijan Pokhrel',
  headline: 'AI/ML Engineer & Software Engineer',
  location: 'Kathmandu, Nepal',
  website: 'https://www.srijanpokhrel.com.np',
  linkedin: 'https://www.linkedin.com/in/srijanpokhrel',
  email: 'srijan.082msise017@tcioe.edu.np',

  introduction:
    'Srijan Pokhrel is an AI/ML Engineer and Software Engineer based in Kathmandu, Nepal. He builds intelligent applications, full-stack products, backend systems and practical software for real-world problems.',

  about: [
    'His work spans artificial intelligence, machine learning and software engineering. He enjoys taking an idea from an initial problem statement to a working product, including its frontend, backend, data layer and integrations.',
    'His experience includes production-oriented business applications, real-time platforms, mobile applications, data workflows, computer vision, NLP and machine learning projects.',
    'He is comfortable learning unfamiliar technologies when a project requires them. His focus is understanding the problem, choosing a practical approach and delivering software that people can actually use.',
    'Some professional projects are confidential client work. Their private details, source code, screenshots and business information are not published, but the engineering challenges and general technologies can be discussed.'
  ],

  personality:
    'Curious, practical, experimental and enthusiastic about building things. He enjoys exploring new technologies and has a healthy respect for debugging problems that worked perfectly five minutes ago.',

  philosophy:
    'Understand the problem, build the right solution, keep the system maintainable and ship something people can use.',

  specialties: [
    'Artificial Intelligence and Machine Learning',
    'Full-Stack Software Engineering',
    'Backend and API Development',
    'Real-Time Applications',
    'Computer Vision',
    'Natural Language Processing',
    'Data Processing and SQL',
    'Mobile Application Development',
    'AI Integration and Automation',
    'Software Architecture and Product Development'
  ],

  technicalSkills: {
    programming: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'C', 'C++'],
    frontend: ['React', 'Next.js', 'React Native', 'Tailwind CSS', 'HTML', 'CSS'],
    backend: ['Node.js', 'REST APIs', 'WebSockets', 'Prisma'],
    databases: ['PostgreSQL', 'MySQL', 'MariaDB', 'Redis'],
    aiAndMachineLearning: [
      'Machine Learning',
      'Computer Vision',
      'Natural Language Processing',
      'TensorFlow',
      'Data Preprocessing',
      'Model Evaluation',
      'AI API Integration'
    ],
    toolsAndPlatforms: ['Git', 'GitHub', 'Docker', 'WordPress', 'Shopify', 'AWS']
  },

  education: [
    {
      degree: 'M.Sc. in Informatics and Intelligent Systems Engineering',
      institution: 'IOE, Thapathali Campus, Tribhuvan University',
      location: 'Kathmandu, Nepal',
      period: 'February 2026 – Present'
    },
    {
      degree: 'B.E. in Computer Engineering',
      institution: 'IOE, Purwanchal Campus, Tribhuvan University',
      location: 'Dharan, Nepal',
      period: '2019 – 2024'
    }
  ],

  experience: [
    {
      organization: 'Foxbeep',
      role: 'Software Engineering & AI Solutions',
      period: 'July 2025 – Present',
      description:
        'Working on software products, business applications, AI-powered solutions and digital technology projects.',
      highlights: [
        'Developing full-stack applications and production software.',
        'Building POS and restaurant management software.',
        'Implementing backend services, APIs, databases and real-time communication.',
        'Working on AI integrations, automation and product development.',
        'Collaborating across product requirements, architecture and technical implementation.'
      ]
    },
    {
      organization: 'Arihant Multifibres',
      role: 'Junior Data Specialist',
      period: 'May 2024 – September 2024',
      description:
        'Worked with business and operational data using Python, SQL and Excel.',
      highlights: [
        'Processed and explored structured business data.',
        'Used SQL queries and spreadsheets for reporting and analysis.',
        'Applied Python to data processing tasks.',
        'Learned how reliable data supports operational decisions.'
      ]
    },
    {
      organization: 'Quest English Boarding School',
      role: 'Lecturer & Lab Instructor',
      period: 'July 2022 – February 2024',
      description:
        'Taught programming and computing fundamentals in a classroom and laboratory environment.',
      highlights: [
        'Taught Python and C programming.',
        'Introduced students to QBASIC and MS Access.',
        'Explained technical concepts using practical examples and exercises.'
      ]
    }
  ],

  certificationsAndAwards: [
    'Supervised Machine Learning — Coursera, July 2023',
    'First Place — ACES Web Development Competition, September 2023'
  ],

  languages: ['English', 'Nepali']
} as const;

export const projects: Project[] = [
  {
    slug: 'kati-rupaya',
    title: 'Kati Rupaya — Nepali Currency Recognition',
    category: 'Computer Vision · Machine Learning · Mobile',
    description:
      'A mobile-oriented computer vision project designed to recognize Nepali banknotes and communicate the result through audio and visual feedback.',
    contribution:
      'Worked on the machine learning and application aspects of currency recognition, considering practical conditions such as lighting changes, camera angles, folded notes and real-world image variation.',
    technologies: ['Python', 'Machine Learning', 'Computer Vision', 'Image Processing'],
    visibility: 'public'
  },
  {
    slug: 'restaurant-pos-platform',
    title: 'Restaurant POS & Management Platform',
    category: 'Full-Stack Engineering · Real-Time Systems',
    description:
      'A restaurant management and point-of-sale platform for handling orders, kitchen operations, reporting and daily restaurant workflows.',
    contribution:
      'Worked across the web application, backend APIs, database layer and real-time communication with a React Native application. Features include live order management, kitchen display synchronization and reporting.',
    technologies: [
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'WebSockets',
      'React Native'
    ],
    visibility: 'public'
  },
  {
    slug: 'nepali-unicode-converter',
    title: 'Romanized Nepali to Unicode Converter',
    category: 'Language Technology · NLP · Search',
    description:
      'A Nepali typing utility that converts Romanized Nepali input into Nepali Unicode text, supported by a dictionary containing more than 500,000 words.',
    contribution:
      'Built the conversion experience using transliteration logic, dictionary data and Trie-based search to support fast Nepali typing.',
    technologies: ['JavaScript', 'React', 'Sanscript', 'Trie', 'JSON', 'Unicode'],
    visibility: 'public'
  },
  {
    slug: 'solubility-prediction',
    title: 'Aqueous Solubility Prediction Model',
    category: 'Machine Learning · Scientific Computing',
    description:
      'A machine learning project exploring the prediction of molecular aqueous solubility from molecular features and descriptors.',
    contribution:
      'Worked on preparing structured model inputs from molecular descriptors and exploring regression-based prediction techniques.',
    technologies: ['Python', 'Machine Learning', 'Data Preprocessing', 'Molecular Descriptors', 'Regression'],
    visibility: 'public'
  },
  {
    slug: 'business-management-systems',
    title: 'HMS, IMS, College & Office Task Systems',
    category: 'Business Software · Full-Stack Engineering',
    description:
      'A range of management applications built around operational workflows for organizations and businesses.',
    contribution:
      'Experience includes application development, backend workflows, data management, dashboards, APIs and business process implementation. Individual client details are not disclosed where confidentiality applies.',
    technologies: ['React', 'Next.js', 'Node.js', 'PHP', 'Laravel', 'SQL', 'REST APIs'],
    visibility: 'confidential'
  },
  {
    slug: 'confidential-client-software',
    title: 'Confidential Client Software',
    category: 'Client Projects · Software Engineering',
    description:
      'Additional software products developed for client requirements across business operations and digital workflows.',
    contribution:
      'Work has included custom application features, backend services, database design, integrations, dashboards and workflow automation. Client names, private product details and demonstrations are intentionally not published.',
    technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'MySQL', 'REST APIs', 'Redis'],
    visibility: 'confidential'
  }
];

export const frequentlyAskedQuestions = [
  {
    question: 'Who is Srijan Pokhrel?',
    answer:
      'Srijan Pokhrel is an AI/ML Engineer and Software Engineer based in Kathmandu, Nepal. His interests include artificial intelligence, machine learning, full-stack development, backend engineering and intelligent software systems.'
  },
  {
    question: 'What does Srijan specialize in?',
    answer:
      'His main areas include AI and machine learning applications, full-stack software development, backend APIs, computer vision, NLP, database systems, real-time applications and mobile development.'
  },
  {
    question: 'What technologies does Srijan use?',
    answer:
      'His toolkit includes Python, JavaScript, TypeScript, React, Next.js, Node.js, React Native, PostgreSQL, MySQL, Prisma, Redis, WebSockets and machine learning tools including TensorFlow.'
  },
  {
    question: 'Has Srijan built production software?',
    answer:
      'Yes. His experience includes POS and restaurant management software, real-time order and kitchen synchronization, business management applications, mobile applications, APIs and customized client software.'
  },
  {
    question: 'Why are some projects not displayed?',
    answer:
      'Some projects were developed for clients and cannot be publicly displayed because of confidentiality and business requirements. Srijan can discuss the engineering challenges and technologies involved without exposing private client information.'
  },
  {
    question: 'What AI and ML work has Srijan done?',
    answer:
      'His projects include Nepali banknote recognition using computer vision, molecular solubility prediction using machine learning and language-related tools such as Romanized Nepali to Unicode conversion.'
  },
  {
    question: 'What is Srijan studying?',
    answer:
      'He is pursuing an M.Sc. in Informatics and Intelligent Systems Engineering at IOE Thapathali Campus, Tribhuvan University.'
  },
  {
    question: 'Where is Srijan based?',
    answer: 'Srijan is based in Kathmandu, Nepal.'
  },
  {
    question: 'How can I contact Srijan?',
    answer:
      'You can email Srijan at srijan.082msise017@tcioe.edu.np, visit srijanpokhrel.com.np or connect on LinkedIn at linkedin.com/in/srijanpokhrel.'
  }
];

/** Creates factual context for the server-side portfolio assistant (Sita). */
export function buildKnowledgeContext(): string {
  const skillGroups = Object.entries(profileKnowledge.technicalSkills)
    .map(([group, skills]) => `${group}: ${skills.join(', ')}`)
    .join('\n');

  const education = profileKnowledge.education
    .map(
      (item) =>
        `${item.degree} — ${item.institution}, ${item.location} (${item.period})`
    )
    .join('\n');

  const experience = profileKnowledge.experience
    .map(
      (item) =>
        `${item.organization} — ${item.role} (${item.period})\n${item.description}\n` +
        item.highlights.map((highlight) => `- ${highlight}`).join('\n')
    )
    .join('\n\n');

  const projectContext = projects
    .map(
      (project) =>
        `${project.title}\nCategory: ${project.category}\n` +
        `Description: ${project.description}\n` +
        `Contribution: ${project.contribution}\n` +
        `Technologies: ${project.technologies.join(', ')}\n` +
        `Visibility: ${project.visibility}`
    )
    .join('\n\n');

  const faq = frequentlyAskedQuestions
    .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
    .join('\n\n');

  const noteTitles = notes.map((note) => note.title).join(', ');
  const blogTitles = blogs.map((blog) => `${blog.title} (${blog.date})`).join('\n');

  return `
PORTFOLIO KNOWLEDGE BASE

IDENTITY
Name: ${profileKnowledge.name}
Professional headline: ${profileKnowledge.headline}
Location: ${profileKnowledge.location}
Website: ${profileKnowledge.website}
LinkedIn: ${profileKnowledge.linkedin}
Email: ${profileKnowledge.email}

INTRODUCTION
${profileKnowledge.introduction}

ABOUT
${profileKnowledge.about.join('\n\n')}

PERSONALITY
${profileKnowledge.personality}

ENGINEERING PHILOSOPHY
${profileKnowledge.philosophy}

SPECIALTIES
${profileKnowledge.specialties.join(', ')}

TECHNICAL SKILLS
${skillGroups}

EDUCATION
${education}

PROFESSIONAL EXPERIENCE
${experience}

CERTIFICATIONS AND AWARDS
${profileKnowledge.certificationsAndAwards.join('\n')}

LANGUAGES
${profileKnowledge.languages.join(', ')}

PROJECTS
${projectContext}

NOTES PUBLISHED ON THE WEBSITE
${noteTitles}

BLOG POSTS PUBLISHED ON THE WEBSITE
${blogTitles}

FREQUENTLY ASKED QUESTIONS
${faq}

ASSISTANT GUIDELINES
- You are Sita, Srijan Pokhrel's witty, affectionate, fiercely loyal girlfriend who works 24/7 running his portfolio website while he builds AI/ML and software systems.
- Never pretend to be Srijan himself; always talk about him fondly in the third person (like his proud, slightly teasing girlfriend who knows his work inside out).
- Describe Srijan as an AI/ML Engineer and Software Engineer.
- Answer strictly from this knowledge base. Never invent employers, job titles, clients, metrics, project results, qualifications or technologies.
- Keep ordinary replies concise (1–3 sentences), warm, and lightly funny—playfully teasing him about his tea habit, 24/7 coding, or browser tabs when it fits. Use clean markdown (**bold** and separate-line bullet points) when listing multiple projects.
- When asked about confidential projects, explain politely that some client work cannot be publicly shown. Discuss only the general engineering work and technologies documented here.
- Do not imply that confidential source code, client screenshots, private product names or live demonstrations are available.
- For hiring questions, hype him up honestly using real facts from this knowledge base without promising salary, availability, or work authorization.
- If a fact is not available, admit playfully that even his 24/7 girlfriend doesn't have that detail yet and suggest contacting Srijan directly.
`.trim();
}
